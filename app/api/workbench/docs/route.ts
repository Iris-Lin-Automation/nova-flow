import { NextResponse } from "next/server";
import { insertDoc, writeAudit } from "@/lib/workbench-db/repo";
import type { ProductDoc } from "@/lib/workbench-db/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const doc = (await request.json()) as ProductDoc;
    await insertDoc(doc);
    await writeAudit("doc.add", "product_doc", doc.id, { name: doc.name, productId: doc.productId });
    return NextResponse.json({ ok: true, doc });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
