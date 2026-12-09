import http from "http";
import { spawn } from "child_process";
import fs from "fs/promises";
import os from "os";
import path from "path";
import crypto from "crypto";

const PORT = Number(process.env.PORT || 8080);
const SANDBOX_TOKEN = process.env.JAVA_SANDBOX_TOKEN?.trim() || "";
const COMPILE_TIMEOUT_MS = 10_000;
const RUN_TIMEOUT_MS = 4_000;
const MAX_OUTPUT_BYTES = 65_536;

const BLOCKED_PATTERNS = [
  /\bRuntime\s*\.\s*getRuntime\b/,
  /\bProcessBuilder\b/,
  /\bjava\.lang\.Process\b/,
  /\bjava\.io\.File\b|\bFileWriter\b|\bFileReader\b|\bFileInputStream\b|\bFileOutputStream\b|\bRandomAccessFile\b/,
  /\bjava\.nio\.file\b/,
  /\bjava\.net\b|\bSocket\b|\bServerSocket\b|\bHttpURLConnection\b/,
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
  if (code.length > 50_000) return "Source code exceeds 50KB limit.";
  const cleaned = stripComments(code);
  for (const re of BLOCKED_PATTERNS) {
    if (re.test(cleaned)) return "Sandbox Security Policy: Restricted API usage detected.";
  }
  return null;
}

function detectMainClassName(code) {
  const cleaned = stripComments(code);
  const pub = cleaned.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (pub) return pub[1];
  const withMain = cleaned.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)[\s\S]*?\bpublic\s+static\s+void\s+main\b/);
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
  return text.replace(/\r\n/g, "\n").split("\n").map((l) => l.trimEnd()).join("\n").trim();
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
      env: { PATH: "/opt/java/openjdk/bin:/usr/bin:/bin", LANG: "en_US.UTF-8", HOME: cwd, TMPDIR: cwd },
      stdio: ["pipe", "pipe", "pipe"],
    });

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (c) => {
      if (stdout.length < MAX_OUTPUT_BYTES) stdout += c.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stdout.length);
    });
    child.stderr.on("data", (c) => {
      if (stderr.length < MAX_OUTPUT_BYTES) stderr += c.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stderr.length);
    });
    child.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code: 1, stdout, stderr: stderr || err.message, timedOut, elapsedMs: Date.now() - start });
    });
    child.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code, stdout, stderr, timedOut, elapsedMs: Date.now() - start });
    });

    if (stdinData) child.stdin.write(stdinData);
    child.stdin.end();
  });
}

async function runCode(code, stdin = "") {
  const err = validateCode(code);
  if (err) {
    return { success: false, stdout: "", stderr: err, compilationError: err, runtimeError: null, timedOut: false, executionTimeMs: 0 };
  }

  const dir = path.join(os.tmpdir(), `jp-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const className = detectMainClassName(code);

  try {
    await fs.writeFile(path.join(dir, `${className}.java`), code, { encoding: "utf8", mode: 0o600 });
    const comp = await execProc("javac", ["-encoding", "UTF-8", `${className}.java`], dir, COMPILE_TIMEOUT_MS);
    if (comp.timedOut) {
      return { success: false, stdout: "", stderr: "Compilation timed out.", compilationError: "Compilation timed out after 10s.", runtimeError: null, timedOut: true, executionTimeMs: comp.elapsedMs };
    }
    if (comp.code !== 0) {
      const msg = sanitizePaths(comp.stderr, dir) || "Compilation failed.";
      return { success: false, stdout: comp.stdout, stderr: msg, compilationError: msg, runtimeError: null, timedOut: false, executionTimeMs: comp.elapsedMs };
    }

    const run = await execProc(
      "java",
      ["-Xmx128m", "-Xms16m", "-XX:MaxMetaspaceSize=64m", "-XX:+ExitOnOutOfMemoryError", "-Djava.awt.headless=true", `-Duser.dir=${dir}`, className],
      dir,
      RUN_TIMEOUT_MS,
      stdin
    );

    if (run.timedOut) {
      return { success: false, stdout: run.stdout, stderr: "Time Limit Exceeded (4.0s).", compilationError: null, runtimeError: "Time Limit Exceeded (4.0s).", timedOut: true, executionTimeMs: run.elapsedMs };
    }
    if (run.code !== 0) {
      const rerr = sanitizePaths(run.stderr, dir) || `Exited with code ${run.code}`;
      return { success: false, stdout: run.stdout, stderr: rerr, compilationError: null, runtimeError: rerr, timedOut: false, executionTimeMs: run.elapsedMs };
    }
    return { success: true, stdout: run.stdout, stderr: sanitizePaths(run.stderr, dir), compilationError: null, runtimeError: null, timedOut: false, executionTimeMs: run.elapsedMs };
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

async function evaluateCases(code, testCases = []) {
  const err = validateCode(code);
  if (err) {
    return { allPassed: false, passedCount: 0, totalCount: testCases.length, compilationError: err, results: [], totalTimeMs: 0 };
  }

  const dir = path.join(os.tmpdir(), `jp-eval-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const className = detectMainClassName(code);

  try {
    await fs.writeFile(path.join(dir, `${className}.java`), code, { encoding: "utf8", mode: 0o600 });
    const comp = await execProc("javac", ["-encoding", "UTF-8", `${className}.java`], dir, COMPILE_TIMEOUT_MS);
    if (comp.code !== 0 || comp.timedOut) {
      return {
        allPassed: false,
        passedCount: 0,
        totalCount: testCases.length,
        compilationError: comp.timedOut ? "Compilation timed out." : sanitizePaths(comp.stderr, dir) || "Compilation failed.",
        results: [],
        totalTimeMs: comp.elapsedMs,
      };
    }

    const results = [];
    let passedCount = 0;
    let totalTimeMs = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const run = await execProc(
        "java",
        ["-Xmx128m", "-Xms16m", "-XX:MaxMetaspaceSize=64m", "-XX:+ExitOnOutOfMemoryError", "-Djava.awt.headless=true", `-Duser.dir=${dir}`, className],
        dir,
        RUN_TIMEOUT_MS,
        tc.input || ""
      );
      totalTimeMs += run.elapsedMs;
      const passed = !run.timedOut && run.code === 0 && normalizeOutput(run.stdout) === normalizeOutput(tc.expectedOutput || "");
      if (passed) passedCount++;
      results.push({
        index: i + 1,
        passed,
        isHidden: Boolean(tc.isHidden),
        description: tc.isHidden ? undefined : tc.description,
        input: tc.isHidden ? "[Hidden Input]" : tc.input,
        expectedOutput: tc.isHidden ? "[Hidden Expected Output]" : tc.expectedOutput,
        actualOutput: tc.isHidden ? (passed ? "[Passed]" : "[Hidden Output]") : run.stdout,
        error: run.timedOut ? "Time Limit Exceeded (4.0s)" : run.code !== 0 ? sanitizePaths(run.stderr, dir) || `Exited with code ${run.code}` : undefined,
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
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 200_000) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try { resolve(JSON.parse(raw || "{}")); } catch { reject(new Error("Invalid JSON")); }
    });
  });
}

http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.url === "/health" && req.method === "GET") {
    res.end(JSON.stringify({ ok: true, service: "javapath-sandbox" }));
    return;
  }
  if (SANDBOX_TOKEN && req.headers.authorization !== `Bearer ${SANDBOX_TOKEN}`) {
    res.statusCode = 401;
    res.end(JSON.stringify({ error: "Unauthorized" }));
    return;
  }
  try {
    const body = await readJson(req);
    if (req.url === "/run" && req.method === "POST") {
      res.end(JSON.stringify(await runCode(body.code, body.stdin || "")));
      return;
    }
    if (req.url === "/evaluate" && req.method === "POST") {
      res.end(JSON.stringify(await evaluateCases(body.code, body.testCases || [])));
      return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  } catch (err) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Bad request" }));
  }
}).listen(PORT, () => {
  console.log(`JavaPath isolated sandbox listening on :${PORT}`);
});
