import { spawn } from "child_process";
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
  { pattern: /\bjava\.io\.File\b|\bFileWriter\b|\bFileReader\b|\bFileInputStream\b|\bFileOutputStream\b/, reason: "Direct filesystem access is restricted in the sandbox." },
  { pattern: /\bjava\.nio\.file\b/, reason: "java.nio.file is restricted in the sandbox." },
  { pattern: /\bjava\.net\b|\bSocket\b|\bServerSocket\b|\bHttpURLConnection\b/, reason: "Network operations are restricted in the sandbox." },
  { pattern: /\bSystem\s*\.\s*load(Library)?\b/, reason: "Native library loading is restricted in the sandbox." },
  { pattern: /\bUnsafe\b/, reason: "sun.misc.Unsafe is restricted in the sandbox." },
  { pattern: /\bSystem\s*\.\s*getenv\b/, reason: "Environment variable access is restricted in the sandbox." },
  { pattern: /\bClass\s*\.\s*forName\b/, reason: "Dynamic class loading via Class.forName is restricted in the sandbox." },
];

export function validateSandboxSecurity(code: string): string | null {
  if (!code || !code.trim()) {
    return "Source code cannot be empty.";
  }
  if (code.length > 50_000) {
    return "Source code exceeds the 50KB limit.";
  }
  for (const rule of BLOCKED_PATTERNS) {
    if (rule.pattern.test(code)) {
      return `Sandbox Security Policy: ${rule.reason}`;
    }
  }
  return null;
}

function detectMainClassName(code: string): string {
  const publicClassMatch = code.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (publicClassMatch) return publicClassMatch[1];

  const classWithMainMatch = code.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)[\s\S]*?\bpublic\s+static\s+void\s+main\b/);
  if (classWithMainMatch) return classWithMainMatch[1];

  const anyClassMatch = code.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (anyClassMatch) return anyClassMatch[1];

  return "Main";
}

function execProcess(
  command: string,
  args: string[],
  cwd: string,
  timeoutMs: number,
  stdinData?: string
): Promise<{ code: number | null; stdout: string; stderr: string; timedOut: boolean; elapsedMs: number }> {
  return new Promise((resolve) => {
    const start = Date.now();
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let settled = false;

    const child = spawn(command, args, {
      cwd,
      env: {
        PATH: "/usr/bin:/bin:/usr/local/bin",
        LANG: "en_US.UTF-8",
        NODE_ENV: "production",
      } as NodeJS.ProcessEnv,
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

    if (stdinData !== undefined) {
      child.stdin.write(stdinData);
    }
    child.stdin.end();
  });
}

async function createSandboxDir(): Promise<string> {
  const dir = path.join(os.tmpdir(), `javapath-sandbox-${crypto.randomUUID()}`);
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

async function cleanupSandboxDir(dir: string) {
  try {
    await fs.rm(dir, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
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

  const sandboxDir = await createSandboxDir();
  const className = detectMainClassName(code);
  const filePath = path.join(sandboxDir, `${className}.java`);

  try {
    await fs.writeFile(filePath, code, "utf8");

    const compileRes = await execProcess(
      "javac",
      ["-encoding", "UTF-8", `${className}.java`],
      sandboxDir,
      COMPILE_TIMEOUT_MS
    );

    if (compileRes.timedOut) {
      return {
        success: false,
        stdout: "",
        stderr: "Compilation timed out.",
        compilationError: "Compilation timed out after 10 seconds.",
        runtimeError: null,
        timedOut: true,
        executionTimeMs: compileRes.elapsedMs,
      };
    }

    if (compileRes.code !== 0) {
      return {
        success: false,
        stdout: compileRes.stdout,
        stderr: compileRes.stderr,
        compilationError: compileRes.stderr || "Compilation failed.",
        runtimeError: null,
        timedOut: false,
        executionTimeMs: compileRes.elapsedMs,
      };
    }

    const runRes = await execProcess(
      "java",
      ["-Xmx128m", "-Xms16m", "-XX:MaxMetaspaceSize=64m", "-Djava.awt.headless=true", className],
      sandboxDir,
      RUN_TIMEOUT_MS,
      stdin
    );

    if (runRes.timedOut) {
      return {
        success: false,
        stdout: runRes.stdout,
        stderr: "Execution timed out (Time Limit Exceeded: 4s). Check for infinite loops.",
        compilationError: null,
        runtimeError: "Time Limit Exceeded (4.0s)",
        timedOut: true,
        executionTimeMs: runRes.elapsedMs,
      };
    }

    if (runRes.code !== 0) {
      return {
        success: false,
        stdout: runRes.stdout,
        stderr: runRes.stderr,
        compilationError: null,
        runtimeError: runRes.stderr || `Process exited with code ${runRes.code}`,
        timedOut: false,
        executionTimeMs: runRes.elapsedMs,
      };
    }

    return {
      success: true,
      stdout: runRes.stdout,
      stderr: runRes.stderr,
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

  const sandboxDir = await createSandboxDir();
  const className = detectMainClassName(code);
  const filePath = path.join(sandboxDir, `${className}.java`);

  try {
    await fs.writeFile(filePath, code, "utf8");

    const compileRes = await execProcess(
      "javac",
      ["-encoding", "UTF-8", `${className}.java`],
      sandboxDir,
      COMPILE_TIMEOUT_MS
    );

    if (compileRes.code !== 0 || compileRes.timedOut) {
      return {
        allPassed: false,
        passedCount: 0,
        totalCount: testCases.length,
        compilationError: compileRes.timedOut
          ? "Compilation timed out."
          : compileRes.stderr || "Compilation failed.",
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
        "java",
        ["-Xmx128m", "-Xms16m", "-XX:MaxMetaspaceSize=64m", "-Djava.awt.headless=true", className],
        sandboxDir,
        RUN_TIMEOUT_MS,
        tc.input
      );

      totalTimeMs += runRes.elapsedMs;
      const actual = normalizeOutput(runRes.stdout);
      const expected = normalizeOutput(tc.expectedOutput);
      const passed = !runRes.timedOut && runRes.code === 0 && actual === expected;

      if (passed) passedCount++;

      results.push({
        index: i + 1,
        passed,
        isHidden: Boolean(tc.isHidden),
        description: tc.description,
        input: tc.isHidden ? "[Hidden Input]" : tc.input,
        expectedOutput: tc.isHidden ? "[Hidden Expected Output]" : tc.expectedOutput,
        actualOutput: tc.isHidden && !passed ? "[Hidden]" : runRes.stdout,
        error: runRes.timedOut
          ? "Time Limit Exceeded (4s)"
          : runRes.code !== 0
            ? runRes.stderr || `Exited with code ${runRes.code}`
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
