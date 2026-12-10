import http from "http";
import { spawn, spawnSync } from "child_process";
import fs from "fs/promises";
import os from "os";
import path from "path";
import crypto from "crypto";

const PORT = Number(process.env.PORT || 8080);
const HOST = "0.0.0.0";
const SANDBOX_TOKEN = process.env.JAVA_SANDBOX_TOKEN?.trim() || "";
const COMPILE_TIMEOUT_MS = 10_000;
const RUN_TIMEOUT_MS = 4_000;
const MAX_OUTPUT_BYTES = 65_536;
const MAX_REQUEST_BYTES = 150_000;
const MAX_CODE_BYTES = 50_000;
const MAX_STDIN_BYTES = 32_768;
const MAX_TEST_CASES = 25;
const MAX_CONCURRENT_EXECUTIONS = Number(process.env.MAX_CONCURRENT_EXECUTIONS || 6);
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 60);

const STARTED_AT = Date.now();
let activeExecutions = 0;
const rateBuckets = new Map();

// Verify javac & java on startup
function detectJdkVersion() {
  const res = spawnSync("javac", ["-version"], { encoding: "utf8", timeout: 3000 });
  if (res.status !== 0) return null;
  return (res.stdout || res.stderr || "javac").trim();
}
const JDK_VERSION = detectJdkVersion();

const BLOCKED_PATTERNS = [
  /\bRuntime\s*\.\s*getRuntime\b/,
  /\bProcessBuilder\b/,
  /\bjava\.lang\.Process\b/,
  /\bjava\.io\.File\b|\bFileWriter\b|\bFileReader\b|\bFileInputStream\b|\bFileOutputStream\b|\bRandomAccessFile\b/,
  /\bjava\.nio\.file\b/,
  /\bjava\.net\b|\bSocket\b|\bServerSocket\b|\bHttpURLConnection\b|\bURLConnection\b|\bjava\.net\.URL\b/,
  /\bSystem\s*\.\s*load(Library)?\b/,
  /\bUnsafe\b/,
  /\bSystem\s*\.\s*(getenv|setProperty|clearProperty|getProperties)\b/,
  /\bClass\s*\.\s*forName\b/,
  /\bjava\.lang\.reflect\b|\bMethodHandles\b/,
  /\bjavax\.script\b|\bScriptEngine\b/,
];

function stripComments(code) {
  return code.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");
}

function validateCode(code) {
  if (!code || typeof code !== "string" || !code.trim()) return "Source code cannot be empty.";
  if (code.length > MAX_CODE_BYTES) return "Source code exceeds 50KB limit.";
  const cleaned = stripComments(code);
  for (const re of BLOCKED_PATTERNS) {
    if (re.test(cleaned)) {
      return "Sandbox Security Policy: Restricted API usage detected.";
    }
  }
  return null;
}

function detectMainClassName(code) {
  const cleaned = stripComments(code);
  const pub = cleaned.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (pub) return pub[1];
  const withMain = cleaned.match(
    /\bclass\s+([A-Za-z_][A-Za-z0-9_]*)[\s\S]*?\bpublic\s+static\s+void\s+main\b/
  );
  if (withMain) return withMain[1];
  const anyCls = cleaned.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
  return anyCls ? anyCls[1] : "Main";
}

function sanitizePaths(text, dir) {
  if (!text) return "";
  const escaped = dir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`${escaped}[/\\\\]?`, "g"), "").trimEnd();
}

function normalizeOutput(text) {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim();
}

function timingSafeTokenMatch(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function isAuthorized(req) {
  if (!SANDBOX_TOKEN) return true;
  const authHeader = req.headers.authorization || "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    return timingSafeTokenMatch(authHeader.slice(7).trim(), SANDBOX_TOKEN);
  }
  const custom = req.headers["x-sandbox-token"];
  if (typeof custom === "string") {
    return timingSafeTokenMatch(custom.trim(), SANDBOX_TOKEN);
  }
  return false;
}

function checkRateLimit(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : null) ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateBuckets.set(ip, { windowStart: now, count: 1 });
    return true;
  }
  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function killProcessTree(child) {
  if (!child.pid) return;
  try {
    process.kill(-child.pid, "SIGKILL");
  } catch {
    try {
      child.kill("SIGKILL");
    } catch {
      // ignore already exited
    }
  }
}

function execProc(cmd, args, cwd, timeoutMs, stdinData = "") {
  return new Promise((resolve) => {
    const start = Date.now();
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let settled = false;

    const child = spawn(cmd, args, {
      cwd,
      detached: true,
      env: {
        PATH: "/opt/java/openjdk/bin:/usr/bin:/bin:/usr/local/bin",
        LANG: "en_US.UTF-8",
        LC_ALL: "en_US.UTF-8",
        HOME: cwd,
        TMPDIR: cwd,
      },
      stdio: ["pipe", "pipe", "pipe"],
    });

    const timer = setTimeout(() => {
      timedOut = true;
      killProcessTree(child);
    }, timeoutMs);

    child.stdout.on("data", (c) => {
      if (stdout.length < MAX_OUTPUT_BYTES) {
        stdout += c.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stdout.length);
      }
    });
    child.stderr.on("data", (c) => {
      if (stderr.length < MAX_OUTPUT_BYTES) {
        stderr += c.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stderr.length);
      }
    });
    child.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        code: 1,
        stdout,
        stderr: stderr || err.message,
        timedOut,
        elapsedMs: Date.now() - start,
      });
    });
    child.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        code,
        stdout,
        stderr,
        timedOut,
        elapsedMs: Date.now() - start,
      });
    });

    if (stdinData) child.stdin.write(stdinData);
    child.stdin.end();
  });
}

function buildJvmArgs(dir, className) {
  return [
    "-Xmx128m",
    "-Xms16m",
    "-XX:MaxMetaspaceSize=64m",
    "-XX:ActiveProcessorCount=1",
    "-XX:+ExitOnOutOfMemoryError",
    "-Djava.awt.headless=true",
    `-Duser.dir=${dir}`,
    `-Duser.home=${dir}`,
    `-Djava.io.tmpdir=${dir}`,
    className,
  ];
}

async function runCode(code, stdin = "") {
  const err = validateCode(code);
  if (err) {
    return {
      success: false,
      stdout: "",
      stderr: err,
      compilationError: err,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }
  if (typeof stdin !== "string" || stdin.length > MAX_STDIN_BYTES) {
    return {
      success: false,
      stdout: "",
      stderr: "Standard input must be a string <= 32KB.",
      compilationError: "Standard input exceeds 32KB limit.",
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }

  const dir = path.join(os.tmpdir(), `jp-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const className = detectMainClassName(code);

  try {
    await fs.writeFile(path.join(dir, `${className}.java`), code, {
      encoding: "utf8",
      mode: 0o600,
    });
    const comp = await execProc(
      "javac",
      ["-encoding", "UTF-8", `${className}.java`],
      dir,
      COMPILE_TIMEOUT_MS
    );
    if (comp.timedOut) {
      return {
        success: false,
        stdout: "",
        stderr: "Compilation timed out after 10s.",
        compilationError: "Compilation timed out after 10s.",
        runtimeError: null,
        timedOut: true,
        executionTimeMs: comp.elapsedMs,
      };
    }
    if (comp.code !== 0) {
      const msg = sanitizePaths(comp.stderr, dir) || "Compilation failed.";
      return {
        success: false,
        stdout: comp.stdout,
        stderr: msg,
        compilationError: msg,
        runtimeError: null,
        timedOut: false,
        executionTimeMs: comp.elapsedMs,
      };
    }

    const run = await execProc(
      "java",
      buildJvmArgs(dir, className),
      dir,
      RUN_TIMEOUT_MS,
      stdin
    );

    if (run.timedOut) {
      return {
        success: false,
        stdout: run.stdout,
        stderr: "Time Limit Exceeded (4.0s). Check for infinite loops.",
        compilationError: null,
        runtimeError: "Time Limit Exceeded (4.0s).",
        timedOut: true,
        executionTimeMs: run.elapsedMs,
      };
    }
    if (run.code !== 0) {
      const rerr = sanitizePaths(run.stderr, dir) || `Exited with code ${run.code}`;
      return {
        success: false,
        stdout: run.stdout,
        stderr: rerr,
        compilationError: null,
        runtimeError: rerr,
        timedOut: false,
        executionTimeMs: run.elapsedMs,
      };
    }
    return {
      success: true,
      stdout: run.stdout,
      stderr: sanitizePaths(run.stderr, dir),
      compilationError: null,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: run.elapsedMs,
    };
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

async function evaluateCases(code, testCases = []) {
  const err = validateCode(code);
  if (err) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: Array.isArray(testCases) ? testCases.length : 0,
      compilationError: err,
      results: [],
      totalTimeMs: 0,
    };
  }
  if (!Array.isArray(testCases) || testCases.length === 0 || testCases.length > MAX_TEST_CASES) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: 0,
      compilationError: `testCases must contain between 1 and ${MAX_TEST_CASES} cases.`,
      results: [],
      totalTimeMs: 0,
    };
  }

  const dir = path.join(os.tmpdir(), `jp-eval-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const className = detectMainClassName(code);

  try {
    await fs.writeFile(path.join(dir, `${className}.java`), code, {
      encoding: "utf8",
      mode: 0o600,
    });
    const comp = await execProc(
      "javac",
      ["-encoding", "UTF-8", `${className}.java`],
      dir,
      COMPILE_TIMEOUT_MS
    );
    if (comp.code !== 0 || comp.timedOut) {
      return {
        allPassed: false,
        passedCount: 0,
        totalCount: testCases.length,
        compilationError: comp.timedOut
          ? "Compilation timed out after 10s."
          : sanitizePaths(comp.stderr, dir) || "Compilation failed.",
        results: [],
        totalTimeMs: comp.elapsedMs,
      };
    }

    const results = [];
    let passedCount = 0;
    let totalTimeMs = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i] || {};
      const run = await execProc(
        "java",
        buildJvmArgs(dir, className),
        dir,
        RUN_TIMEOUT_MS,
        typeof tc.input === "string" ? tc.input : ""
      );
      totalTimeMs += run.elapsedMs;
      const passed =
        !run.timedOut &&
        run.code === 0 &&
        normalizeOutput(run.stdout) === normalizeOutput(String(tc.expectedOutput || ""));
      if (passed) passedCount++;
      results.push({
        index: i + 1,
        passed,
        isHidden: Boolean(tc.isHidden),
        description: tc.isHidden ? undefined : tc.description,
        input: tc.isHidden ? "[Hidden Input]" : String(tc.input || ""),
        expectedOutput: tc.isHidden ? "[Hidden Expected Output]" : String(tc.expectedOutput || ""),
        actualOutput: tc.isHidden ? (passed ? "[Passed]" : "[Hidden Output]") : run.stdout,
        error: run.timedOut
          ? "Time Limit Exceeded (4.0s)"
          : run.code !== 0
            ? sanitizePaths(run.stderr, dir) || `Exited with code ${run.code}`
            : undefined,
        executionTimeMs: run.elapsedMs,
      });
    }

    return {
      allPassed: passedCount === testCases.length && testCases.length > 0,
      passedCount,
      totalCount: testCases.length,
      compilationError: null,
      results,
      totalTimeMs,
    };
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    let bytes = 0;
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_REQUEST_BYTES) {
        const err = new Error("Payload too large");
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      raw += chunk.toString("utf8");
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch {
        const err = new Error("Invalid JSON");
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  const reqPath = (req.url || "/").split("?")[0];

  if (reqPath === "/health" && req.method === "GET") {
    const ok = Boolean(JDK_VERSION);
    res.statusCode = ok ? 200 : 503;
    res.end(
      JSON.stringify({
        ok,
        service: "javapath-sandbox",
        jdk: JDK_VERSION || "unavailable",
        authEnabled: Boolean(SANDBOX_TOKEN),
        activeExecutions,
        uptimeSeconds: Math.floor((Date.now() - STARTED_AT) / 1000),
      })
    );
    return;
  }

  if (!isAuthorized(req)) {
    res.statusCode = 401;
    res.end(JSON.stringify({ error: "Unauthorized" }));
    return;
  }

  if (!checkRateLimit(req)) {
    res.statusCode = 429;
    res.end(JSON.stringify({ error: "Rate limit exceeded. Please wait a moment and retry." }));
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  if (activeExecutions >= MAX_CONCURRENT_EXECUTIONS) {
    res.statusCode = 503;
    res.end(JSON.stringify({ error: "Sandbox is busy. Please retry in a few seconds." }));
    return;
  }

  activeExecutions += 1;
  try {
    const body = await readJson(req);
    if (reqPath === "/run") {
      res.end(JSON.stringify(await runCode(body.code, body.stdin ?? "")));
      return;
    }
    if (reqPath === "/evaluate") {
      res.end(JSON.stringify(await evaluateCases(body.code, body.testCases ?? [])));
      return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  } catch (err) {
    res.statusCode = err?.statusCode || 400;
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Bad request" }));
  } finally {
    activeExecutions = Math.max(0, activeExecutions - 1);
  }
});

server.listen(PORT, HOST, () => {
  console.log(
    `JavaPath isolated sandbox listening on http://${HOST}:${PORT} (jdk=${JDK_VERSION || "missing"}, auth=${Boolean(SANDBOX_TOKEN)})`
  );
});
