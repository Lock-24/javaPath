import { spawn, spawnSync } from "child_process";
import fsSync from "fs";
import fs from "fs/promises";
import os from "os";
import path from "path";
import crypto from "crypto";
import type { TestCase } from "@/types";

export interface JavaRunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  compilationError: string | null;
  runtimeError: string | null;
  timedOut: boolean;
  executionTimeMs: number;
}

export interface TestCaseResult {
  index: number;
  passed: boolean;
  isHidden: boolean;
  description?: string;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  error?: string;
  executionTimeMs: number;
}

export interface EvaluationResult {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  compilationError: string | null;
  results: TestCaseResult[];
  totalTimeMs: number;
}

const COMPILE_TIMEOUT_MS = 10_000;
const RUN_TIMEOUT_MS = 4_000;
const MAX_OUTPUT_BYTES = 65_536;

const BLOCKED_PATTERNS: { pattern: RegExp; reason: string }[] = [
  { pattern: /\bRuntime\s*\.\s*getRuntime\b/, reason: "Runtime.getRuntime() is restricted in the sandbox." },
  { pattern: /\bProcessBuilder\b/, reason: "ProcessBuilder is restricted in the sandbox." },
  { pattern: /\bjava\.lang\.Process\b/, reason: "Process execution APIs are restricted in the sandbox." },
  {
    pattern: /\bjava\.io\.File\b|\bFileWriter\b|\bFileReader\b|\bFileInputStream\b|\bFileOutputStream\b|\bRandomAccessFile\b/,
    reason: "Direct filesystem access is restricted in the sandbox.",
  },
  { pattern: /\bjava\.nio\.file\b/, reason: "java.nio.file is restricted in the sandbox." },
  {
    pattern: /\bjava\.net\b|\bSocket\b|\bServerSocket\b|\bHttpURLConnection\b|\bURLConnection\b/,
    reason: "Network operations are restricted in the sandbox.",
  },
  { pattern: /\bSystem\s*\.\s*load(Library)?\b/, reason: "Native library loading is restricted in the sandbox." },
  { pattern: /\bUnsafe\b/, reason: "sun.misc.Unsafe is restricted in the sandbox." },
  { pattern: /\bSystem\s*\.\s*(getenv|setProperty|clearProperty|getProperties)\b/, reason: "Environment and system property manipulation is restricted in the sandbox." },
  { pattern: /\bClass\s*\.\s*forName\b/, reason: "Dynamic class loading via Class.forName is restricted in the sandbox." },
  { pattern: /\bjava\.lang\.reflect\b|\bMethodHandles\b/, reason: "Reflection APIs are restricted in the sandbox." },
  { pattern: /\bjavax\.script\b|\bScriptEngine\b/, reason: "Scripting engine APIs are restricted in the sandbox." },
];

export function validateSandboxSecurity(code: string): string | null {
  if (!code || !code.trim()) {
    return "Source code cannot be empty.";
  }
  if (code.length > 50_000) {
    return "Source code exceeds the 50KB limit.";
  }
  const stripped = stripComments(code);
  for (const rule of BLOCKED_PATTERNS) {
    if (rule.pattern.test(stripped)) {
      return `Sandbox Security Policy: ${rule.reason}`;
    }
  }
  return null;
}

function stripComments(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/[^\n]*/g, " ");
}

function detectMainClassName(code: string): string {
  const cleaned = stripComments(code);
  const publicClassMatch = cleaned.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (publicClassMatch) return publicClassMatch[1];

  const classWithMainMatch = cleaned.match(
    /\bclass\s+([A-Za-z_][A-Za-z0-9_]*)[\s\S]*?\bpublic\s+static\s+void\s+main\b/
  );
  if (classWithMainMatch) return classWithMainMatch[1];

  const anyClassMatch = cleaned.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (anyClassMatch) return anyClassMatch[1];

  return "Main";
}

function sanitizeCompilerPaths(text: string, sandboxDir: string): string {
  if (!text) return "";
  const escapedDir = sandboxDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text
    .replace(new RegExp(`${escapedDir}[/\\\\]?`, "g"), "")
    .trimEnd();
}

interface JdkBinaries {
  javacPath: string;
  javaPath: string;
  binDir: string;
}

let cachedJdk: JdkBinaries | null | undefined;

function isExecutableFile(p: string): boolean {
  try {
    const stat = fsSync.statSync(p);
    if (!stat.isFile()) return false;
    fsSync.accessSync(p, fsSync.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function resolveJdkBinaries(): JdkBinaries | null {
  if (cachedJdk !== undefined) return cachedJdk;

  const candidateBinDirs: string[] = [];

  if (process.env.JAVAC_PATH && process.env.JAVA_PATH) {
    if (isExecutableFile(process.env.JAVAC_PATH) && isExecutableFile(process.env.JAVA_PATH)) {
      cachedJdk = {
        javacPath: process.env.JAVAC_PATH,
        javaPath: process.env.JAVA_PATH,
        binDir: path.dirname(process.env.JAVAC_PATH),
      };
      return cachedJdk;
    }
  }

  if (process.env.JAVA_HOME) {
    candidateBinDirs.push(path.join(process.env.JAVA_HOME, "bin"));
  }

  // Standard system & Homebrew & JDK locations
  candidateBinDirs.push(
    "/usr/bin",
    "/usr/local/bin",
    "/opt/homebrew/opt/openjdk/bin",
    "/opt/homebrew/opt/openjdk@21/bin",
    "/opt/homebrew/opt/openjdk@17/bin",
    "/usr/local/opt/openjdk/bin"
  );

  // macOS Library JVMs
  try {
    const jvmBase = "/Library/Java/JavaVirtualMachines";
    if (fsSync.existsSync(jvmBase)) {
      for (const entry of fsSync.readdirSync(jvmBase)) {
        candidateBinDirs.push(path.join(jvmBase, entry, "Contents", "Home", "bin"));
      }
    }
  } catch {
    // ignore
  }

  // Linux /usr/lib/jvm
  try {
    const linuxJvm = "/usr/lib/jvm";
    if (fsSync.existsSync(linuxJvm)) {
      for (const entry of fsSync.readdirSync(linuxJvm)) {
        candidateBinDirs.push(path.join(linuxJvm, entry, "bin"));
      }
    }
  } catch {
    // ignore
  }

  // Inherited PATH directories
  if (process.env.PATH) {
    for (const dir of process.env.PATH.split(path.delimiter)) {
      if (dir) candidateBinDirs.push(dir);
    }
  }

  const seen = new Set<string>();
  for (const dir of candidateBinDirs) {
    if (!dir || seen.has(dir)) continue;
    seen.add(dir);
    const javac = path.join(dir, process.platform === "win32" ? "javac.exe" : "javac");
    const java = path.join(dir, process.platform === "win32" ? "java.exe" : "java");
    if (isExecutableFile(javac) && isExecutableFile(java)) {
      // Verify stub on macOS actually resolves a real JDK (not empty Xcode shim)
      const check = spawnSync(javac, ["-version"], {
        env: { PATH: `${dir}:/usr/bin:/bin`, LANG: "en_US.UTF-8", NODE_ENV: "production" },
        encoding: "utf8",
        timeout: 3000,
      });
      if (check.status === 0) {
        cachedJdk = { javacPath: javac, javaPath: java, binDir: dir };
        return cachedJdk;
      }
    }
  }

  cachedJdk = null;
  return null;
}

function missingJdkMessage(): string {
  return (
    "Java Sandbox Environment Unavailable: No JDK (javac) binary is installed in this server runtime " +
    "(standard Vercel Serverless Functions do not bundle a JDK). Configure JAVA_SANDBOX_URL (using the included sandbox-service/ Docker image), " +
    "JUDGE0_API_URL, or PISTON_API_URL in your deployment environment variables, or deploy on a JDK-enabled container."
  );
}

function execProcess(
  command: string,
  args: string[],
  cwd: string,
  binDir: string,
  timeoutMs: number,
  stdinData?: string
): Promise<{
  code: number | null;
  stdout: string;
  stderr: string;
  timedOut: boolean;
  elapsedMs: number;
  spawnError?: string;
}> {
  return new Promise((resolve) => {
    const start = Date.now();
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let settled = false;

    // Minimal environment: never leak server env vars, DATABASE_URL, or API keys
    const sandboxEnv: NodeJS.ProcessEnv = {
      PATH: `${binDir}:/usr/bin:/bin`,
      LANG: "en_US.UTF-8",
      LC_ALL: "en_US.UTF-8",
      HOME: cwd,
      TMPDIR: cwd,
      NODE_ENV: "production",
    };

    const child = spawn(command, args, {
      cwd,
      env: sandboxEnv,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (chunk: Buffer) => {
      if (stdout.length < MAX_OUTPUT_BYTES) {
        stdout += chunk.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stdout.length);
      }
    });

    child.stderr.on("data", (chunk: Buffer) => {
      if (stderr.length < MAX_OUTPUT_BYTES) {
        stderr += chunk.toString("utf8").slice(0, MAX_OUTPUT_BYTES - stderr.length);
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
        spawnError: err.message,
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

    if (stdinData !== undefined && stdinData.length > 0) {
      child.stdin.write(stdinData);
    }
    child.stdin.end();
  });
}

async function createSandboxDir(): Promise<string> {
  const dir = path.join(os.tmpdir(), `javapath-sandbox-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  return dir;
}

async function cleanupSandboxDir(dir: string) {
  try {
    await fs.rm(dir, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
}

async function callRemoteSandbox<T>(
  endpoint: "/run" | "/evaluate",
  payload: Record<string, unknown>,
  timeoutMs: number
): Promise<{ data?: T; error?: string }> {
  const rawBaseUrl = process.env.JAVA_SANDBOX_URL?.trim();
  if (!rawBaseUrl) return {};

  let baseUrl: string;
  try {
    const parsed = new URL(rawBaseUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { error: "JAVA_SANDBOX_URL must use http:// or https://." };
    }
    baseUrl = parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return { error: "JAVA_SANDBOX_URL is not a valid URL." };
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = process.env.JAVA_SANDBOX_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      let msg = res.statusText;
      try {
        const errJson = (await res.json()) as { error?: string };
        if (errJson?.error) msg = errJson.error;
      } catch {
        const txt = await res.text().catch(() => "");
        if (txt) msg = txt;
      }
      return { error: `Remote Java Sandbox error (HTTP ${res.status}): ${msg}` };
    }
    return { data: (await res.json()) as T };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return { error: "Remote Java Sandbox timed out before completing execution." };
    }
    return {
      error: `Could not reach JAVA_SANDBOX_URL: ${
        err instanceof Error ? err.message : "network error"
      }`,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runViaRemoteSandboxService(
  code: string,
  stdin: string
): Promise<JavaRunResult | null> {
  if (!process.env.JAVA_SANDBOX_URL?.trim()) return null;
  const res = await callRemoteSandbox<JavaRunResult>("/run", { code, stdin }, 18_000);
  if (res.error) {
    return {
      success: false,
      stdout: "",
      stderr: res.error,
      compilationError: res.error,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }
  return res.data ?? null;
}

async function evaluateViaRemoteSandboxService(
  code: string,
  testCases: TestCase[]
): Promise<EvaluationResult | null> {
  if (!process.env.JAVA_SANDBOX_URL?.trim()) return null;
  const res = await callRemoteSandbox<EvaluationResult>(
    "/evaluate",
    { code, testCases },
    25_000
  );
  if (res.error) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      compilationError: res.error,
      results: [],
      totalTimeMs: 0,
    };
  }
  return res.data ?? null;
}

async function runViaJudge0(code: string, stdin: string): Promise<JavaRunResult | null> {
  const judgeUrl = process.env.JUDGE0_API_URL?.trim().replace(/\/+$/, "");
  if (!judgeUrl) return null;

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY?.trim()) {
    headers["X-Auth-Token"] = process.env.JUDGE0_API_KEY.trim();
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY.trim();
  }

  const t0 = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18_000);
  try {
    const res = await fetch(`${judgeUrl}/submissions?base64_encoded=false&wait=true`, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        source_code: code,
        language_id: Number(process.env.JUDGE0_JAVA_LANGUAGE_ID || 91), // Java JDK 17+
        stdin,
        cpu_time_limit: 4,
        wall_time_limit: 6,
        memory_limit: 131072,
      }),
    });
    const data = (await res.json()) as {
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
      time?: string | null;
      status?: { id: number; description: string };
    };
    const elapsedMs = data.time ? Math.round(Number(data.time) * 1000) : Date.now() - t0;
    const statusId = data.status?.id ?? 0;

    if (statusId === 6 || data.compile_output) {
      return {
        success: false,
        stdout: data.stdout ?? "",
        stderr: data.compile_output ?? "Compilation error",
        compilationError: data.compile_output ?? "Compilation error",
        runtimeError: null,
        timedOut: false,
        executionTimeMs: elapsedMs,
      };
    }

    if (statusId === 5) {
      return {
        success: false,
        stdout: data.stdout ?? "",
        stderr: "Time Limit Exceeded",
        compilationError: null,
        runtimeError: "Time Limit Exceeded",
        timedOut: true,
        executionTimeMs: elapsedMs,
      };
    }

    if (statusId !== 3 || data.stderr) {
      return {
        success: false,
        stdout: data.stdout ?? "",
        stderr: data.stderr ?? data.status?.description ?? "Runtime error",
        compilationError: null,
        runtimeError: data.stderr ?? data.status?.description ?? "Runtime error",
        timedOut: false,
        executionTimeMs: elapsedMs,
      };
    }

    return {
      success: true,
      stdout: data.stdout ?? "",
      stderr: "",
      compilationError: null,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: elapsedMs,
    };
  } catch (err) {
    return {
      success: false,
      stdout: "",
      stderr: err instanceof Error ? err.message : "Judge0 execution failed",
      compilationError: `Judge0 sandbox unavailable: ${
        err instanceof Error ? err.message : "error"
      }`,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: Date.now() - t0,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runViaPiston(code: string, stdin: string): Promise<JavaRunResult | null> {
  const pistonUrl = process.env.PISTON_API_URL?.trim().replace(/\/+$/, "");
  if (!pistonUrl) return null;

  const t0 = Date.now();
  const className = detectMainClassName(code);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18_000);
  try {
    const res = await fetch(`${pistonUrl}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        language: "java",
        version: "*",
        files: [{ name: `${className}.java`, content: code }],
        stdin,
        compile_timeout: COMPILE_TIMEOUT_MS,
        run_timeout: RUN_TIMEOUT_MS,
      }),
    });
    const data = (await res.json()) as {
      compile?: { code: number; stdout: string; stderr: string; signal?: string | null };
      run?: { code: number; stdout: string; stderr: string; signal?: string | null };
      message?: string;
    };

    if (!res.ok) {
      return {
        success: false,
        stdout: "",
        stderr: data.message || res.statusText,
        compilationError: `Piston sandbox error: ${data.message || res.statusText}`,
        runtimeError: null,
        timedOut: false,
        executionTimeMs: Date.now() - t0,
      };
    }

    if (data.compile && data.compile.code !== 0) {
      return {
        success: false,
        stdout: data.compile.stdout ?? "",
        stderr: data.compile.stderr ?? "Compilation failed.",
        compilationError: data.compile.stderr || "Compilation failed.",
        runtimeError: null,
        timedOut: false,
        executionTimeMs: Date.now() - t0,
      };
    }

    const timedOut = data.run?.signal === "SIGKILL";
    if (timedOut) {
      return {
        success: false,
        stdout: data.run?.stdout ?? "",
        stderr: "Execution timed out (Time Limit Exceeded).",
        compilationError: null,
        runtimeError: "Time Limit Exceeded (4.0s)",
        timedOut: true,
        executionTimeMs: Date.now() - t0,
      };
    }

    if (data.run && data.run.code !== 0) {
      return {
        success: false,
        stdout: data.run.stdout ?? "",
        stderr: data.run.stderr ?? "",
        compilationError: null,
        runtimeError: data.run.stderr || `Process exited with code ${data.run.code}`,
        timedOut: false,
        executionTimeMs: Date.now() - t0,
      };
    }

    return {
      success: true,
      stdout: data.run?.stdout ?? "",
      stderr: data.run?.stderr ?? "",
      compilationError: null,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: Date.now() - t0,
    };
  } catch (err) {
    return {
      success: false,
      stdout: "",
      stderr: err instanceof Error ? err.message : "Piston execution failed",
      compilationError: `Piston sandbox unavailable: ${
        err instanceof Error ? err.message : "error"
      }`,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: Date.now() - t0,
    };
  } finally {
    clearTimeout(timer);
  }
}

export function getSandboxCapabilities(): {
  mode: "REMOTE_SANDBOX" | "JUDGE0" | "PISTON" | "LOCAL_JDK" | "UNAVAILABLE";
  available: boolean;
  detail: string;
} {
  if (process.env.JAVA_SANDBOX_URL?.trim()) {
    return { mode: "REMOTE_SANDBOX", available: true, detail: "Connected to dedicated Java Sandbox microservice." };
  }
  if (process.env.JUDGE0_API_URL?.trim()) {
    return { mode: "JUDGE0", available: true, detail: "Connected to Judge0 execution service." };
  }
  if (process.env.PISTON_API_URL?.trim()) {
    return { mode: "PISTON", available: true, detail: "Connected to Piston execution engine." };
  }
  if (process.env.VERCEL === "1") {
    return { mode: "UNAVAILABLE", available: false, detail: missingJdkMessage() };
  }
  const jdk = resolveJdkBinaries();
  if (jdk) {
    return { mode: "LOCAL_JDK", available: true, detail: `Isolated local JDK (${jdk.javacPath}).` };
  }
  return { mode: "UNAVAILABLE", available: false, detail: missingJdkMessage() };
}

export async function runJavaCode(code: string, stdin = ""): Promise<JavaRunResult> {
  const securityError = validateSandboxSecurity(code);
  if (securityError) {
    return {
      success: false,
      stdout: "",
      stderr: securityError,
      compilationError: securityError,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }

  // Prefer remote isolated sandbox when configured (production Vercel architecture)
  const remoteResult =
    (await runViaRemoteSandboxService(code, stdin)) ??
    (await runViaJudge0(code, stdin)) ??
    (await runViaPiston(code, stdin));
  if (remoteResult) return remoteResult;

  if (process.env.VERCEL === "1") {
    const msg = missingJdkMessage();
    return {
      success: false,
      stdout: "",
      stderr: msg,
      compilationError: msg,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }

  const jdk = resolveJdkBinaries();
  if (!jdk) {
    const msg = missingJdkMessage();
    return {
      success: false,
      stdout: "",
      stderr: msg,
      compilationError: msg,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: 0,
    };
  }

  const sandboxDir = await createSandboxDir();
  const className = detectMainClassName(code);
  const filePath = path.join(sandboxDir, `${className}.java`);

  try {
    await fs.writeFile(filePath, code, { encoding: "utf8", mode: 0o600 });

    const compileRes = await execProcess(
      jdk.javacPath,
      ["-encoding", "UTF-8", `${className}.java`],
      sandboxDir,
      jdk.binDir,
      COMPILE_TIMEOUT_MS
    );

    if (compileRes.spawnError) {
      const msg = `Java compiler could not start (${compileRes.spawnError}). Check JDK installation.`;
      return {
        success: false,
        stdout: "",
        stderr: msg,
        compilationError: msg,
        runtimeError: null,
        timedOut: false,
        executionTimeMs: compileRes.elapsedMs,
      };
    }

    if (compileRes.timedOut) {
      return {
        success: false,
        stdout: "",
        stderr: "Compilation timed out after 10 seconds.",
        compilationError: "Compilation timed out after 10 seconds.",
        runtimeError: null,
        timedOut: true,
        executionTimeMs: compileRes.elapsedMs,
      };
    }

    if (compileRes.code !== 0) {
      const cleanErr = sanitizeCompilerPaths(compileRes.stderr, sandboxDir) || "Compilation failed.";
      return {
        success: false,
        stdout: compileRes.stdout,
        stderr: cleanErr,
        compilationError: cleanErr,
        runtimeError: null,
        timedOut: false,
        executionTimeMs: compileRes.elapsedMs,
      };
    }

    const runRes = await execProcess(
      jdk.javaPath,
      [
        "-Xmx128m",
        "-Xms16m",
        "-XX:MaxMetaspaceSize=64m",
        "-XX:+ExitOnOutOfMemoryError",
        "-Djava.awt.headless=true",
        `-Duser.dir=${sandboxDir}`,
        `-Duser.home=${sandboxDir}`,
        className,
      ],
      sandboxDir,
      jdk.binDir,
      RUN_TIMEOUT_MS,
      stdin
    );

    if (runRes.timedOut) {
      return {
        success: false,
        stdout: runRes.stdout,
        stderr: "Execution timed out (Time Limit Exceeded: 4.0s). Check for infinite loops.",
        compilationError: null,
        runtimeError: "Time Limit Exceeded (4.0s). Your program did not finish within the allowed time.",
        timedOut: true,
        executionTimeMs: runRes.elapsedMs,
      };
    }

    if (runRes.code !== 0) {
      const cleanRuntimeErr =
        sanitizeCompilerPaths(runRes.stderr, sandboxDir) ||
        `Process exited with code ${runRes.code}`;
      return {
        success: false,
        stdout: runRes.stdout,
        stderr: cleanRuntimeErr,
        compilationError: null,
        runtimeError: cleanRuntimeErr,
        timedOut: false,
        executionTimeMs: runRes.elapsedMs,
      };
    }

    return {
      success: true,
      stdout: runRes.stdout,
      stderr: sanitizeCompilerPaths(runRes.stderr, sandboxDir),
      compilationError: null,
      runtimeError: null,
      timedOut: false,
      executionTimeMs: runRes.elapsedMs,
    };
  } finally {
    await cleanupSandboxDir(sandboxDir);
  }
}

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

export async function evaluateJavaTestCases(
  code: string,
  testCases: TestCase[]
): Promise<EvaluationResult> {
  const securityError = validateSandboxSecurity(code);
  if (securityError) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      compilationError: securityError,
      results: [],
      totalTimeMs: 0,
    };
  }

  const remoteEval = await evaluateViaRemoteSandboxService(code, testCases);
  if (remoteEval) return remoteEval;

  // If Judge0/Piston remote adapters are configured without dedicated JAVA_SANDBOX_URL
  if (process.env.JUDGE0_API_URL?.trim() || process.env.PISTON_API_URL?.trim()) {
    const results: TestCaseResult[] = [];
    let passedCount = 0;
    let totalTimeMs = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const runRes =
        (await runViaJudge0(code, tc.input)) ?? (await runViaPiston(code, tc.input));
      if (!runRes) break;
      if (runRes.compilationError) {
        return {
          allPassed: false,
          passedCount: 0,
          totalCount: testCases.length,
          compilationError: runRes.compilationError,
          results: [],
          totalTimeMs: runRes.executionTimeMs,
        };
      }
      totalTimeMs += runRes.executionTimeMs;
      const passed =
        runRes.success && normalizeOutput(runRes.stdout) === normalizeOutput(tc.expectedOutput);
      if (passed) passedCount++;
      results.push({
        index: i + 1,
        passed,
        isHidden: Boolean(tc.isHidden),
        description: tc.isHidden ? undefined : tc.description,
        input: tc.isHidden ? "[Hidden Input]" : tc.input,
        expectedOutput: tc.isHidden ? "[Hidden Expected Output]" : tc.expectedOutput,
        actualOutput: tc.isHidden ? (passed ? "[Passed]" : "[Hidden Output]") : runRes.stdout,
        error: runRes.timedOut
          ? "Time Limit Exceeded (4.0s)"
          : runRes.runtimeError || undefined,
        executionTimeMs: runRes.executionTimeMs,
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
  }

  const jdk = resolveJdkBinaries();
  if (!jdk) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: testCases.length,
      compilationError: missingJdkMessage(),
      results: [],
      totalTimeMs: 0,
    };
  }

  const sandboxDir = await createSandboxDir();
  const className = detectMainClassName(code);
  const filePath = path.join(sandboxDir, `${className}.java`);

  try {
    await fs.writeFile(filePath, code, { encoding: "utf8", mode: 0o600 });

    const compileRes = await execProcess(
      jdk.javacPath,
      ["-encoding", "UTF-8", `${className}.java`],
      sandboxDir,
      jdk.binDir,
      COMPILE_TIMEOUT_MS
    );

    if (compileRes.code !== 0 || compileRes.timedOut || compileRes.spawnError) {
      return {
        allPassed: false,
        passedCount: 0,
        totalCount: testCases.length,
        compilationError: compileRes.timedOut
          ? "Compilation timed out."
          : sanitizeCompilerPaths(compileRes.stderr, sandboxDir) || "Compilation failed.",
        results: [],
        totalTimeMs: compileRes.elapsedMs,
      };
    }

    const results: TestCaseResult[] = [];
    let passedCount = 0;
    let totalTimeMs = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const runRes = await execProcess(
        jdk.javaPath,
        [
          "-Xmx128m",
          "-Xms16m",
          "-XX:MaxMetaspaceSize=64m",
          "-XX:+ExitOnOutOfMemoryError",
          "-Djava.awt.headless=true",
          `-Duser.dir=${sandboxDir}`,
          `-Duser.home=${sandboxDir}`,
          className,
        ],
        sandboxDir,
        jdk.binDir,
        RUN_TIMEOUT_MS,
        tc.input
      );

      totalTimeMs += runRes.elapsedMs;
      const actual = normalizeOutput(runRes.stdout);
      const expected = normalizeOutput(tc.expectedOutput);
      const passed = !runRes.timedOut && runRes.code === 0 && actual === expected;

      if (passed) passedCount++;

      // Never expose hidden test case inputs, expected outputs, or hidden diffs
      results.push({
        index: i + 1,
        passed,
        isHidden: Boolean(tc.isHidden),
        description: tc.isHidden ? undefined : tc.description,
        input: tc.isHidden ? "[Hidden Input]" : tc.input,
        expectedOutput: tc.isHidden ? "[Hidden Expected Output]" : tc.expectedOutput,
        actualOutput: tc.isHidden ? (passed ? "[Passed]" : "[Hidden Output]") : runRes.stdout,
        error: runRes.timedOut
          ? "Time Limit Exceeded (4.0s)"
          : runRes.code !== 0
            ? sanitizeCompilerPaths(runRes.stderr, sandboxDir) ||
              `Exited with code ${runRes.code}`
            : undefined,
        executionTimeMs: runRes.elapsedMs,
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
    await cleanupSandboxDir(sandboxDir);
  }
}
