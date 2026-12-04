import { getSql } from "./client";
import type {
  Customer,
  FaqItem,
  FollowUpTask,
  Inquiry,
  Product,
  ProductDoc,
  SourceCite,
} from "./types";
import { applyScores } from "./score";

function asArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T[];
    } catch {
      return [];
    }
  }
  return [];
}

export async function writeAudit(
  action: string,
  entityType: string,
  entityId: string | null,
  detail: Record<string, unknown> = {},
) {
  const sql = getSql();
  await sql`
    INSERT INTO audit_logs (action, entity_type, entity_id, detail)
    VALUES (${action}, ${entityType}, ${entityId}, ${JSON.stringify(detail)}::jsonb)
  `;
}

export async function loadWorkbenchState() {
  const sql = getSql();
  const [productRows, docRows, faqRows, customerRows, quoteRows, purchaseRows, commRows, inquiryRows, followRows, auditRows] =
    await Promise.all([
      sql`SELECT * FROM products ORDER BY sku`,
      sql`SELECT * FROM product_docs ORDER BY updated_at DESC`,
      sql`SELECT * FROM faqs ORDER BY id`,
      sql`SELECT * FROM customers ORDER BY company`,
      sql`SELECT * FROM quotes ORDER BY date DESC`,
      sql`SELECT * FROM purchases ORDER BY date DESC`,
      sql`SELECT * FROM communications ORDER BY date DESC`,
      sql`SELECT * FROM inquiries ORDER BY received_at DESC`,
      sql`SELECT * FROM follow_ups ORDER BY due_at ASC`,
      sql`SELECT id, at, actor, action, entity_type, entity_id, detail FROM audit_logs ORDER BY at DESC LIMIT 50`,
    ]);

  const products: Product[] = productRows.map((r) => ({
    id: String(r.id),
    sku: String(r.sku),
    nameZh: String(r.name_zh),
    nameEn: String(r.name_en),
    category: String(r.category),
    material: String(r.material),
    finish: String(r.finish),
    certs: asArray<string>(r.certs),
    moq: String(r.moq),
    leadTimeDays: Number(r.lead_time_days),
    publicPriceHint: String(r.public_price_hint),
    keySpecs: asArray<string>(r.key_specs),
    oem: Boolean(r.oem),
  }));

  const docs: ProductDoc[] = docRows.map((r) => ({
    id: String(r.id),
    productId: String(r.product_id),
    name: String(r.name),
    type: r.type as ProductDoc["type"],
    size: String(r.size),
    updatedAt: String(r.updated_at),
    note: String(r.note),
    content: r.content ? String(r.content) : undefined,
  }));

  const faqs: FaqItem[] = faqRows.map((r) => ({
    id: String(r.id),
    q: String(r.q),
    aZh: String(r.a_zh),
    aEn: String(r.a_en),
    tags: asArray<string>(r.tags),
  }));

  const customers: Customer[] = customerRows.map((c) => ({
    id: String(c.id),
    company: String(c.company),
    country: String(c.country),
    contact: String(c.contact),
    email: String(c.email),
    tags: asArray<string>(c.tags),
    notes: String(c.notes),
    quotes: quoteRows
      .filter((q) => String(q.customer_id) === String(c.id))
      .map((q) => ({
        id: String(q.id),
        date: String(q.date),
        productSku: String(q.product_sku),
        qty: Number(q.qty),
        unitPriceUsd: Number(q.unit_price_usd),
        incoterm: String(q.incoterm),
        result: String(q.result),
      })),
    purchases: purchaseRows
      .filter((p) => String(p.customer_id) === String(c.id))
      .map((p) => ({
        id: String(p.id),
        date: String(p.date),
        productSku: String(p.product_sku),
        qty: Number(p.qty),
        amountUsd: Number(p.amount_usd),
        note: String(p.note),
      })),
    communications: commRows
      .filter((x) => String(x.customer_id) === String(c.id))
      .map((x) => ({
        id: String(x.id),
        date: String(x.date),
        channel: x.channel as Customer["communications"][number]["channel"],
        summary: String(x.summary),
      })),
  }));

  const rawInquiries: Inquiry[] = inquiryRows.map((r) => ({
    id: String(r.id),
    receivedAt: String(r.received_at),
    customerId: r.customer_id ? String(r.customer_id) : null,
    company: String(r.company),
    country: String(r.country),
    contact: String(r.contact),
    productSku: String(r.product_sku),
    productName: String(r.product_name),
    qty: Number(r.qty),
    status: r.status as Inquiry["status"],
    subject: String(r.subject),
    body: String(r.body),
    channel: r.channel as Inquiry["channel"],
    matchedDocIds: asArray<string>(r.matched_doc_ids),
    draft: r.draft ? String(r.draft) : undefined,
    sources: r.sources ? (asArray<SourceCite>(r.sources) as SourceCite[]) : undefined,
    reviewNote: r.review_note ? String(r.review_note) : undefined,
    urgencyScore: r.urgency_score != null ? Number(r.urgency_score) : undefined,
    urgencyLabel: r.urgency_label ? (String(r.urgency_label) as Inquiry["urgencyLabel"]) : undefined,
    nextFollowUpAt: r.next_follow_up_at ? String(r.next_follow_up_at) : undefined,
    channelMessageId: r.channel_message_id ? String(r.channel_message_id) : undefined,
    emailFrom: r.email_from ? String(r.email_from) : undefined,
    lastCustomerReplyAt: r.last_customer_reply_at ? String(r.last_customer_reply_at) : undefined,
    lastCustomerReply: r.last_customer_reply ? String(r.last_customer_reply) : undefined,
    followUpIntent: r.follow_up_intent
      ? (String(r.follow_up_intent) as Inquiry["followUpIntent"])
      : undefined,
    followUpAction: r.follow_up_action ? String(r.follow_up_action) : undefined,
    overdue: Boolean(r.overdue),
    qualityGate: r.quality_gate
      ? (typeof r.quality_gate === "string"
          ? (JSON.parse(String(r.quality_gate)) as Inquiry["qualityGate"])
          : (r.quality_gate as Inquiry["qualityGate"]))
      : undefined,
  }));

  const inquiries = applyScores(rawInquiries, (id) => customers.find((c) => c.id === id));

  const followUps: FollowUpTask[] = followRows.map((f) => ({
    id: String(f.id),
    inquiryId: String(f.inquiry_id),
    company: String(f.company),
    dueAt: String(f.due_at),
    intent: f.intent as FollowUpTask["intent"],
    action: String(f.action),
    done: Boolean(f.done),
    createdAt: String(f.created_at),
  }));

  return {
    products,
    docs,
    faqs,
    customers,
    inquiries,
    followUps,
    auditLogs: auditRows.map((a) => ({
      id: Number(a.id),
      at: String(a.at),
      actor: String(a.actor),
      action: String(a.action),
      entityType: String(a.entity_type),
      entityId: a.entity_id ? String(a.entity_id) : null,
      detail: a.detail,
    })),
  };
}

export async function upsertInquiry(inquiry: Inquiry) {
  const sql = getSql();
  await sql`
    INSERT INTO inquiries (
      id, received_at, customer_id, company, country, contact, product_sku, product_name,
      qty, status, subject, body, channel, matched_doc_ids, draft, sources, review_note,
      urgency_score, urgency_label, next_follow_up_at, channel_message_id, email_from,
      last_customer_reply_at, last_customer_reply, follow_up_intent, follow_up_action, overdue,
      quality_gate, updated_at
    ) VALUES (
      ${inquiry.id}, ${inquiry.receivedAt}, ${inquiry.customerId}, ${inquiry.company}, ${inquiry.country},
      ${inquiry.contact}, ${inquiry.productSku}, ${inquiry.productName}, ${inquiry.qty}, ${inquiry.status},
      ${inquiry.subject}, ${inquiry.body}, ${inquiry.channel}, ${JSON.stringify(inquiry.matchedDocIds)}::jsonb,
      ${inquiry.draft ?? null}, ${inquiry.sources ? JSON.stringify(inquiry.sources) : null}::jsonb,
      ${inquiry.reviewNote ?? null}, ${inquiry.urgencyScore ?? null}, ${inquiry.urgencyLabel ?? null},
      ${inquiry.nextFollowUpAt ?? null}, ${inquiry.channelMessageId ?? null}, ${inquiry.emailFrom ?? null},
      ${inquiry.lastCustomerReplyAt ?? null}, ${inquiry.lastCustomerReply ?? null},
      ${inquiry.followUpIntent ?? null}, ${inquiry.followUpAction ?? null}, ${Boolean(inquiry.overdue)},
      ${inquiry.qualityGate ? JSON.stringify(inquiry.qualityGate) : null}::jsonb, NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      received_at = EXCLUDED.received_at,
      customer_id = EXCLUDED.customer_id,
      company = EXCLUDED.company,
      country = EXCLUDED.country,
      contact = EXCLUDED.contact,
      product_sku = EXCLUDED.product_sku,
      product_name = EXCLUDED.product_name,
      qty = EXCLUDED.qty,
      status = EXCLUDED.status,
      subject = EXCLUDED.subject,
      body = EXCLUDED.body,
      channel = EXCLUDED.channel,
      matched_doc_ids = EXCLUDED.matched_doc_ids,
      draft = EXCLUDED.draft,
      sources = EXCLUDED.sources,
      review_note = EXCLUDED.review_note,
      urgency_score = EXCLUDED.urgency_score,
      urgency_label = EXCLUDED.urgency_label,
      next_follow_up_at = EXCLUDED.next_follow_up_at,
      channel_message_id = EXCLUDED.channel_message_id,
      email_from = EXCLUDED.email_from,
      last_customer_reply_at = EXCLUDED.last_customer_reply_at,
      last_customer_reply = EXCLUDED.last_customer_reply,
      follow_up_intent = EXCLUDED.follow_up_intent,
      follow_up_action = EXCLUDED.follow_up_action,
      overdue = EXCLUDED.overdue,
      quality_gate = EXCLUDED.quality_gate,
      updated_at = NOW()
  `;
}

export async function insertFollowUp(task: FollowUpTask) {
  const sql = getSql();
  await sql`
    INSERT INTO follow_ups (id, inquiry_id, company, due_at, intent, action, done, created_at)
    VALUES (${task.id}, ${task.inquiryId}, ${task.company}, ${task.dueAt}, ${task.intent}, ${task.action}, ${task.done}, ${task.createdAt})
    ON CONFLICT (id) DO UPDATE SET done = EXCLUDED.done, action = EXCLUDED.action, due_at = EXCLUDED.due_at
  `;
}

export async function completeFollowUp(taskId: string) {
  const sql = getSql();
  await sql`UPDATE follow_ups SET done = TRUE WHERE id = ${taskId}`;
  await writeAudit("followup.complete", "follow_up", taskId);
}

export async function insertDoc(doc: ProductDoc) {
  const sql = getSql();
  await sql`
    INSERT INTO product_docs (id, product_id, name, type, size, updated_at, note, content)
    VALUES (${doc.id}, ${doc.productId}, ${doc.name}, ${doc.type}, ${doc.size}, ${doc.updatedAt}, ${doc.note}, ${doc.content ?? null})
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name, note = EXCLUDED.note, content = EXCLUDED.content, updated_at = EXCLUDED.updated_at
  `;
}

export async function appendCommunication(
  customerId: string,
  record: Customer["communications"][number],
) {
  const sql = getSql();
  await sql`
    INSERT INTO communications (id, customer_id, date, channel, summary)
    VALUES (${record.id}, ${customerId}, ${record.date}, ${record.channel}, ${record.summary})
    ON CONFLICT (id) DO NOTHING
  `;
}
