import { NextRequest, NextResponse } from "next/server";
import { getSandboxCapabilities, runJavaCode } from "@/lib/java-runner";
import { withServerTiming } from "@/lib/perf-server";

export async function GET() {
  return withServerTiming("api/compiler/run#GET", async () => {
    return NextResponse.json(getSandboxCapabilities());
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/compiler/run#POST", async () => {
    try {
      const body = (await req.json()) as { code?: string; stdin?: string };
      if (!body.code || typeof body.code !== "string") {
        return NextResponse.json({ error: "Java source code is required." }, { status: 400 });
      }

      const result = await runJavaCode(body.code, body.stdin ?? "");
      return NextResponse.json(result);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Compiler service error" },
        { status: 500 }
      );
    }
  });
}
