import { NextResponse } from "next/server";

/**
 * Authentication is isolated per browser tab via sessionStorage tokens and
 * verified strictly on the server for all /api/* routes + per-tab guards in AppShell/AdminDashboard.
 * Shared cookies are intentionally NOT used to gate page HTML so logging out in Tab 1
 * never invalidates Tab 2 or Tab 3 on page refresh.
 */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
