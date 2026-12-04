import { getSql } from "./client";
import {
  customers,
  demoFollowUps,
  faqs,
  inquiries,
  productDocs,
  products,
} from "./seed-data";
import { applyScores } from "./score";
import { insertFollowUp, upsertInquiry, writeAudit } from "./repo";

async function ensureWorkbenchColumns() {
  const sql = getSql();
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS quality_gate JSONB`;
}

async function insertScoredInquiries(scored: ReturnType<typeof applyScores>) {
  const sql = getSql();
  for (const inq of scored) {
    await sql`
      INSERT INTO inquiries (
        id, received_at, customer_id, company, country, contact, product_sku, product_name,
        qty, status, subject, body, channel, matched_doc_ids, draft, sources, review_note,
        urgency_score, urgency_label, next_follow_up_at, channel_message_id, email_from,
        last_customer_reply_at, last_customer_reply, follow_up_intent, follow_up_action, overdue,
        quality_gate
      ) VALUES (
        ${inq.id}, ${inq.receivedAt}, ${inq.customerId}, ${inq.company}, ${inq.country}, ${inq.contact},
        ${inq.productSku}, ${inq.productName}, ${inq.qty}, ${inq.status}, ${inq.subject}, ${inq.body},
        ${inq.channel}, ${JSON.stringify(inq.matchedDocIds)}::jsonb, ${inq.draft ?? null},
        ${inq.sources ? JSON.stringify(inq.sources) : null}::jsonb, ${inq.reviewNote ?? null},
        ${inq.urgencyScore ?? null}, ${inq.urgencyLabel ?? null}, ${inq.nextFollowUpAt ?? null},
        ${inq.channelMessageId ?? null}, ${inq.emailFrom ?? null}, ${inq.lastCustomerReplyAt ?? null},
        ${inq.lastCustomerReply ?? null}, ${inq.followUpIntent ?? null}, ${inq.followUpAction ?? null},
        ${Boolean(inq.overdue)},
        ${inq.qualityGate ? JSON.stringify(inq.qualityGate) : null}::jsonb
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }
}

async function upsertDemoFollowUps() {
  for (const task of demoFollowUps) {
    await insertFollowUp(task);
  }
}

export async function seedWorkbenchDatabase(force = false) {
  const sql = getSql();
  await ensureWorkbenchColumns();
  const existing = await sql`SELECT COUNT(*)::int AS n FROM inquiries`;
  const count = Number(existing[0]?.n ?? 0);
  if (count > 0 && !force) {
    return { seeded: false, reason: "already has inquiries", count };
  }

  if (force) {
    await sql`TRUNCATE audit_logs, follow_ups, inquiries, communications, purchases, quotes, product_docs, faqs, products, customers RESTART IDENTITY CASCADE`;
  }

  for (const p of products) {
    await sql`
      INSERT INTO products (
        id, sku, name_zh, name_en, category, material, finish, certs, moq,
        lead_time_days, public_price_hint, key_specs, oem
      ) VALUES (
        ${p.id}, ${p.sku}, ${p.nameZh}, ${p.nameEn}, ${p.category}, ${p.material}, ${p.finish},
        ${JSON.stringify(p.certs)}::jsonb, ${p.moq}, ${p.leadTimeDays}, ${p.publicPriceHint},
        ${JSON.stringify(p.keySpecs)}::jsonb, ${p.oem}
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  for (const d of productDocs) {
    await sql`
      INSERT INTO product_docs (id, product_id, name, type, size, updated_at, note, content)
      VALUES (${d.id}, ${d.productId}, ${d.name}, ${d.type}, ${d.size}, ${d.updatedAt}, ${d.note}, ${d.content ?? null})
      ON CONFLICT (id) DO NOTHING
    `;
  }

  for (const f of faqs) {
    await sql`
      INSERT INTO faqs (id, q, a_zh, a_en, tags)
      VALUES (${f.id}, ${f.q}, ${f.aZh}, ${f.aEn}, ${JSON.stringify(f.tags)}::jsonb)
      ON CONFLICT (id) DO NOTHING
    `;
  }

  for (const c of customers) {
    await sql`
      INSERT INTO customers (id, company, country, contact, email, tags, notes)
      VALUES (${c.id}, ${c.company}, ${c.country}, ${c.contact}, ${c.email}, ${JSON.stringify(c.tags)}::jsonb, ${c.notes})
      ON CONFLICT (id) DO NOTHING
    `;
    for (const q of c.quotes) {
      await sql`
        INSERT INTO quotes (id, customer_id, date, product_sku, qty, unit_price_usd, incoterm, result)
        VALUES (${q.id}, ${c.id}, ${q.date}, ${q.productSku}, ${q.qty}, ${q.unitPriceUsd}, ${q.incoterm}, ${q.result})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const p of c.purchases) {
      await sql`
        INSERT INTO purchases (id, customer_id, date, product_sku, qty, amount_usd, note)
        VALUES (${p.id}, ${c.id}, ${p.date}, ${p.productSku}, ${p.qty}, ${p.amountUsd}, ${p.note})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const m of c.communications) {
      await sql`
        INSERT INTO communications (id, customer_id, date, channel, summary)
        VALUES (${m.id}, ${c.id}, ${m.date}, ${m.channel}, ${m.summary})
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const scored = applyScores(inquiries, (id) => customers.find((c) => c.id === id));
  await insertScoredInquiries(scored);
  await upsertDemoFollowUps();

  await writeAudit("db.seed", "system", null, {
    products: products.length,
    customers: customers.length,
    inquiries: scored.length,
    followUps: demoFollowUps.length,
    force,
  });

  return {
    seeded: true,
    products: products.length,
    customers: customers.length,
    inquiries: scored.length,
    followUps: demoFollowUps.length,
  };
}

/**
 * Payathon Demo：对固定 seed 询盘 UPSERT 草稿/闸门/跟进。
 * 禁止 TRUNCATE；不碰 pay_orders / pay_entitlements / delivery_reports。
 */
export async function enrichDemoSeed() {
  await ensureWorkbenchColumns();
  const sql = getSql();

  for (const c of customers) {
    await sql`
      INSERT INTO customers (id, company, country, contact, email, tags, notes)
      VALUES (${c.id}, ${c.company}, ${c.country}, ${c.contact}, ${c.email}, ${JSON.stringify(c.tags)}::jsonb, ${c.notes})
      ON CONFLICT (id) DO UPDATE SET
        company = EXCLUDED.company,
        country = EXCLUDED.country,
        contact = EXCLUDED.contact,
        email = EXCLUDED.email,
        tags = EXCLUDED.tags,
        notes = EXCLUDED.notes
    `;
  }

  const scored = applyScores(inquiries, (id) => customers.find((c) => c.id === id));
  for (const inq of scored) {
    await upsertInquiry(inq);
  }
  await upsertDemoFollowUps();

  await writeAudit("db.enrich_demo", "system", null, {
    inquiries: scored.map((i) => i.id),
    followUps: demoFollowUps.map((f) => f.id),
  });

  return {
    enriched: true,
    inquiries: scored.length,
    followUps: demoFollowUps.length,
    inquiryIds: scored.map((i) => i.id),
  };
}
