import { getSql } from "@/lib/workbench-db/client";

export type PayOrderStatus = "WAIT_BUYER_PAY" | "PAID" | "CLOSED" | "REFUNDED";

export type PayOrder = {
  outTradeNo: string;
  productCode: string;
  subject: string;
  totalAmount: string;
  status: PayOrderStatus;
  env: "sandbox" | "production";
  ownerKey: string;
  tradeNo?: string;
  buyerId?: string;
  notifyId?: string;
  idempotencyKey?: string;
  paidAt?: string;
  refundedAt?: string;
  creditsGranted: number;
  meta: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type DeliveryReport = {
  id: string;
  ownerKey: string;
  inquiryIds: string[];
  title: string;
  body: string;
  source: "paid" | "demo";
  orderOutTradeNo?: string;
  createdAt: string;
};

let ensured = false;

export async function ensurePayTables() {
  if (ensured) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS pay_orders (
      out_trade_no TEXT PRIMARY KEY,
      product_code TEXT NOT NULL,
      subject TEXT NOT NULL,
      total_amount TEXT NOT NULL,
      status TEXT NOT NULL,
      env TEXT NOT NULL,
      owner_key TEXT NOT NULL,
      trade_no TEXT,
      buyer_id TEXT,
      notify_id TEXT,
      idempotency_key TEXT UNIQUE,
      paid_at TIMESTAMPTZ,
      refunded_at TIMESTAMPTZ,
      credits_granted INT NOT NULL DEFAULT 0,
      meta JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS pay_entitlements (
      owner_key TEXT NOT NULL,
      env TEXT NOT NULL,
      report_credits INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ DEFAULT now(),
      PRIMARY KEY (owner_key, env)
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS delivery_reports (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      inquiry_ids JSONB NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      source TEXT NOT NULL,
      order_out_trade_no TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `;
  ensured = true;
}

function mapOrder(r: Record<string, unknown>): PayOrder {
  return {
    outTradeNo: String(r.out_trade_no),
    productCode: String(r.product_code),
    subject: String(r.subject),
    totalAmount: String(r.total_amount),
    status: String(r.status) as PayOrderStatus,
    env: String(r.env) as "sandbox" | "production",
    ownerKey: String(r.owner_key),
    tradeNo: r.trade_no ? String(r.trade_no) : undefined,
    buyerId: r.buyer_id ? String(r.buyer_id) : undefined,
    notifyId: r.notify_id ? String(r.notify_id) : undefined,
    idempotencyKey: r.idempotency_key ? String(r.idempotency_key) : undefined,
    paidAt: r.paid_at ? String(r.paid_at) : undefined,
    refundedAt: r.refunded_at ? String(r.refunded_at) : undefined,
    creditsGranted: Number(r.credits_granted ?? 0),
    meta:
      typeof r.meta === "object" && r.meta
        ? (r.meta as Record<string, unknown>)
        : {},
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  };
}

export function newOutTradeNo(prefix = "NF") {
  const d = new Date();
  const pad = (n: number, w = 2) => String(n).padStart(w, "0");
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  const rand = Math.floor(Math.random() * 1e6)
    .toString()
    .padStart(6, "0");
  return `${prefix}${stamp}${rand}`;
}

export function amountEquals(a: string, b: string) {
  return Number(a).toFixed(2) === Number(b).toFixed(2);
}

export async function createPayOrder(input: {
  outTradeNo: string;
  productCode: string;
  subject: string;
  totalAmount: string;
  env: "sandbox" | "production";
  ownerKey: string;
  meta?: Record<string, unknown>;
}): Promise<PayOrder> {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO pay_orders (
      out_trade_no, product_code, subject, total_amount, status, env, owner_key, meta
    ) VALUES (
      ${input.outTradeNo}, ${input.productCode}, ${input.subject}, ${input.totalAmount},
      'WAIT_BUYER_PAY', ${input.env}, ${input.ownerKey}, ${JSON.stringify(input.meta ?? {})}::jsonb
    )
    RETURNING *
  `;
  return mapOrder(rows[0] as Record<string, unknown>);
}

export async function findPayOrder(outTradeNo: string) {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`SELECT * FROM pay_orders WHERE out_trade_no = ${outTradeNo} LIMIT 1`;
  return rows[0] ? mapOrder(rows[0] as Record<string, unknown>) : null;
}

export async function listPayOrders(ownerKey: string, limit = 20) {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM pay_orders
    WHERE owner_key = ${ownerKey}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return rows.map((r) => mapOrder(r as Record<string, unknown>));
}

/** 幂等：已 PAID 且已发额度则不再加；否则标记 PAID 并发 credits */
export async function markOrderPaidAndGrant(input: {
  outTradeNo: string;
  tradeNo: string;
  credits: number;
  notifyId?: string;
  buyerId?: string;
}): Promise<{ order: PayOrder; granted: boolean }> {
  await ensurePayTables();
  const sql = getSql();
  const existing = await findPayOrder(input.outTradeNo);
  if (!existing) throw new Error("order not found");

  if (existing.status === "PAID" && existing.creditsGranted > 0) {
    return { order: existing, granted: false };
  }

  const idem = `grant:${input.outTradeNo}:${input.tradeNo}`;
  const rows = await sql`
    UPDATE pay_orders SET
      status = 'PAID',
      trade_no = ${input.tradeNo},
      notify_id = COALESCE(${input.notifyId ?? null}, notify_id),
      buyer_id = COALESCE(${input.buyerId ?? null}, buyer_id),
      paid_at = COALESCE(paid_at, now()),
      idempotency_key = COALESCE(idempotency_key, ${idem}),
      credits_granted = ${input.credits},
      updated_at = now()
    WHERE out_trade_no = ${input.outTradeNo}
      AND (status <> 'PAID' OR credits_granted = 0)
    RETURNING *
  `;

  if (!rows[0]) {
    const again = await findPayOrder(input.outTradeNo);
    return { order: again!, granted: false };
  }

  const order = mapOrder(rows[0] as Record<string, unknown>);
  await sql`
    INSERT INTO pay_entitlements (owner_key, env, report_credits, updated_at)
    VALUES (${order.ownerKey}, ${order.env}, ${input.credits}, now())
    ON CONFLICT (owner_key, env) DO UPDATE SET
      report_credits = pay_entitlements.report_credits + ${input.credits},
      updated_at = now()
  `;
  return { order, granted: true };
}

export async function markOrderClosed(outTradeNo: string) {
  await ensurePayTables();
  const sql = getSql();
  await sql`
    UPDATE pay_orders SET status = 'CLOSED', updated_at = now()
    WHERE out_trade_no = ${outTradeNo} AND status = 'WAIT_BUYER_PAY'
  `;
  return findPayOrder(outTradeNo);
}

export async function markOrderRefunded(outTradeNo: string, revokeCredits = true) {
  await ensurePayTables();
  const sql = getSql();
  const order = await findPayOrder(outTradeNo);
  if (!order) return null;
  await sql`
    UPDATE pay_orders SET
      status = 'REFUNDED',
      refunded_at = now(),
      updated_at = now()
    WHERE out_trade_no = ${outTradeNo}
  `;
  if (revokeCredits && order.creditsGranted > 0) {
    await sql`
      UPDATE pay_entitlements SET
        report_credits = GREATEST(0, report_credits - ${order.creditsGranted}),
        updated_at = now()
      WHERE owner_key = ${order.ownerKey} AND env = ${order.env}
    `;
  }
  return findPayOrder(outTradeNo);
}

export async function getReportCredits(ownerKey: string, env: "sandbox" | "production") {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    SELECT report_credits FROM pay_entitlements
    WHERE owner_key = ${ownerKey} AND env = ${env}
    LIMIT 1
  `;
  return Number(rows[0]?.report_credits ?? 0);
}

export async function consumeReportCredit(ownerKey: string, env: "sandbox" | "production") {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    UPDATE pay_entitlements SET
      report_credits = report_credits - 1,
      updated_at = now()
    WHERE owner_key = ${ownerKey} AND env = ${env} AND report_credits > 0
    RETURNING report_credits
  `;
  if (!rows[0]) return null;
  return Number(rows[0].report_credits);
}

export async function insertDeliveryReport(input: {
  id: string;
  ownerKey: string;
  inquiryIds: string[];
  title: string;
  body: string;
  source: "paid" | "demo";
  orderOutTradeNo?: string;
}): Promise<DeliveryReport> {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO delivery_reports (
      id, owner_key, inquiry_ids, title, body, source, order_out_trade_no
    ) VALUES (
      ${input.id}, ${input.ownerKey}, ${JSON.stringify(input.inquiryIds)}::jsonb,
      ${input.title}, ${input.body}, ${input.source}, ${input.orderOutTradeNo ?? null}
    )
    RETURNING *
  `;
  const r = rows[0] as Record<string, unknown>;
  return {
    id: String(r.id),
    ownerKey: String(r.owner_key),
    inquiryIds: Array.isArray(r.inquiry_ids)
      ? (r.inquiry_ids as string[])
      : JSON.parse(String(r.inquiry_ids)),
    title: String(r.title),
    body: String(r.body),
    source: String(r.source) as "paid" | "demo",
    orderOutTradeNo: r.order_out_trade_no ? String(r.order_out_trade_no) : undefined,
    createdAt: String(r.created_at),
  };
}

export async function listDeliveryReports(ownerKey: string, limit = 20) {
  await ensurePayTables();
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM delivery_reports
    WHERE owner_key = ${ownerKey}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return rows.map((row) => {
    const r = row as Record<string, unknown>;
    return {
      id: String(r.id),
      ownerKey: String(r.owner_key),
      inquiryIds: Array.isArray(r.inquiry_ids)
        ? (r.inquiry_ids as string[])
        : JSON.parse(String(r.inquiry_ids)),
      title: String(r.title),
      body: String(r.body),
      source: String(r.source) as "paid" | "demo",
      orderOutTradeNo: r.order_out_trade_no ? String(r.order_out_trade_no) : undefined,
      createdAt: String(r.created_at),
    } satisfies DeliveryReport;
  });
}
