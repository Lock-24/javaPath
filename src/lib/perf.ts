/**
 * Client-safe browser performance telemetry helpers.
 * Records anonymous timing measurements only (no tokens, passwords, or PII).
 */

export interface ClientPerfSnapshot {
  initialPageLoadMs?: number;
  authInitMs?: number;
  profileFetchMs?: number;
  dashboardFetchMs?: number;
  dashboardUsableMs?: number;
  adminOverviewFetchMs?: number;
  lastUpdatedAt: string;
}

declare global {
  interface Window {
    __JAVAPATH_PERF__?: ClientPerfSnapshot;
  }
}

export function markClientPerf(name: string): void {
  if (typeof window === "undefined" || typeof performance === "undefined") return;
  try {
    performance.mark(`jp:${name}`);
  } catch {
    // ignore unsupported mark errors
  }
}

export function measureClientPerf(
  metric: keyof Omit<ClientPerfSnapshot, "lastUpdatedAt">,
  durationMs: number
): void {
  if (typeof window === "undefined") return;
  const rounded = Math.round(durationMs * 10) / 10;
  const prev = window.__JAVAPATH_PERF__ ?? { lastUpdatedAt: new Date().toISOString() };
  window.__JAVAPATH_PERF__ = {
    ...prev,
    [metric]: rounded,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function captureNavigationLoadMetric(): void {
  if (typeof window === "undefined" || typeof performance === "undefined") return;
  try {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (nav && nav.domInteractive > 0) {
      measureClientPerf("initialPageLoadMs", nav.domInteractive - nav.startTime);
    }
  } catch {
    // ignore
  }
}
