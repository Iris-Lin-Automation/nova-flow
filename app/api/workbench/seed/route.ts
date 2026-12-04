import { NextResponse } from "next/server";
import { enrichDemoSeed, seedWorkbenchDatabase } from "@/lib/workbench-db/seed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      force?: boolean;
      enrich?: boolean;
    };
    if (body.enrich) {
      const result = await enrichDemoSeed();
      return NextResponse.json({ ok: true, mode: "enrich", ...result });
    }
    const result = await seedWorkbenchDatabase(Boolean(body.force));
    return NextResponse.json({ ok: true, mode: "seed", ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
