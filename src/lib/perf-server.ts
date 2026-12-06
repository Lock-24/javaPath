import { AsyncLocalStorage } from "async_hooks";
import { NextResponse } from "next/server";

interface ServerPerfContext {
  startTime: number;
  dbMs: number;
  dbQueries: number;
  authMs: number;
  spans: Record<string, number>;
}

const perfStorage = new AsyncLocalStorage<ServerPerfContext>();

export function recordServerDbTiming(durationMs: number): void {
  const ctx = perfStorage.getStore();
  if (!ctx) return;
  ctx.dbMs += durationMs;
  ctx.dbQueries += 1;
}

export function recordServerSpan(name: string, durationMs: number): void {
  const ctx = perfStorage.getStore();
  if (!ctx) return;
  ctx.spans[name] = (ctx.spans[name] ?? 0) + durationMs;
}

export async function withServerTiming<T extends NextResponse>(
  routeLabel: string,
  handler: () => Promise<T>
): Promise<T> {
  const ctx: ServerPerfContext = {
    startTime: performance.now(),
    dbMs: 0,
    dbQueries: 0,
    authMs: 0,
    spans: {},
  };

  return perfStorage.run(ctx, async () => {
    const res = await handler();
    const totalMs = performance.now() - ctx.startTime;

    const parts: string[] = [];
    for (const [k, v] of Object.entries(ctx.spans)) {
      parts.push(`${k};dur=${v.toFixed(1)}`);
    }
    parts.push(`db;dur=${ctx.dbMs.toFixed(1)};desc="${ctx.dbQueries}q"`);
    parts.push(`total;dur=${totalMs.toFixed(1)}`);

    res.headers.set("Server-Timing", parts.join(", "));
    res.headers.set("X-JavaPath-DB-Queries", String(ctx.dbQueries));
    res.headers.set("Cache-Control", "private, no-store");

    if (process.env.LOG_PERF === "1" || totalMs > 800) {
      console.info(
        `[perf] ${routeLabel} total=${totalMs.toFixed(1)}ms db=${ctx.dbMs.toFixed(1)}ms queries=${ctx.dbQueries}`
      );
    }
    return res;
  });
}
