import type { Customer, FaqItem, Inquiry, Product, ProductDoc, SourceCite } from './types'
import { reviewDraftQuality, type QualityGate } from './qualityReview'
import { retrieveAll } from './retrieve'

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

export interface ReplyContext {
  customers: Customer[]
  products: Product[]
  docs: ProductDoc[]
  faqs: FaqItem[]
}

export async function generateReply(
  inquiry: Inquiry,
  ctx: ReplyContext,
): Promise<{
  draft: string
  sources: SourceCite[]
  status: Inquiry['status']
  hits: string[]
  retrieveProvider: string
  qualityGate: QualityGate
}> {
  await sleep(600)

  const customer = ctx.customers.find((c) => c.id === inquiry.customerId)
  const product = ctx.products.find((p) => p.sku === inquiry.productSku)
  const lastQuote = customer?.quotes.find((q) => q.productSku === inquiry.productSku)

  const query = [
    inquiry.subject,
    inquiry.body,
    inquiry.productSku,
    inquiry.productName,
    customer?.notes ?? '',
  ].join('\n')

  const { hits: retrieved, provider } = await retrieveAll(query, {
    products: ctx.products,
    docs: ctx.docs,
    faqs: ctx.faqs,
    customer,
  })

  const sources = retrieved.map((h) => h.source)
  const hits: string[] = []

  hits.push(
    provider === 'local'
      ? '本地知识库检索完成（可配置 VITE_DIFY_* 接入 Dify）'
      : '已合并 Dify 知识库 + 本地资料检索',
  )

  if (customer) {
    hits.push(
      customer.tags.includes('新客')
        ? `识别新客 ${customer.company} · ${customer.contact}`
        : `命中老客户 ${customer.company} · ${customer.contact}`,
    )
  } else {
    hits.push(`未命中老客户档案 · 按新客处理（${inquiry.company}）`)
  }

  if (product) {
    hits.push(`匹配产品 ${product.sku} · ${product.publicPriceHint}`)
  }

  hits.push(
    `检索命中 ${sources.length} 条来源 · 策略：确认规格能力 · 参考价草稿 · 锁价仍待人审`,
  )

  const firstName = inquiry.contact.split(' ')[0] || 'Customer'
  const specLine =
    product?.keySpecs.join('; ') ||
    sources.find((s) => s.kind === '产品资料' || s.kind === '知识库')?.detail ||
    'see attached datasheet'
  const certLine = product?.certs.join(', ') || 'available on request'
  const lead = product?.leadTimeDays ?? 25
  const moq = product?.moq ?? 'to be confirmed'

  let priceLine = 'we will prepare a formal offer after internal price check'
  if (lastQuote) {
    const offer = Math.max(0.1, lastQuote.unitPriceUsd - 0.3).toFixed(2)
    priceLine = `for ${inquiry.qty} units FOB Jiangmen, a working draft is USD ${offer}/pc (previous ${lastQuote.unitPriceUsd} @ ${lastQuote.qty}) — subject to manager approval`
  } else if (product?.publicPriceHint.includes('USD')) {
    priceLine = `pricing reference on file: ${product.publicPriceHint} — final offer needs human approval`
  }

  const faqHints = sources
    .filter((s) => s.kind === 'FAQ' || s.kind === '知识库')
    .slice(0, 2)
    .map((s, i) => `${i + 1}) ${s.detail}`)
    .join('\n')

  const draft = `Dear ${firstName},

Thank you for your inquiry on ${product?.nameEn ?? inquiry.productName} (${inquiry.productSku}).

Based on our matched product file and knowledge base:
- Key specs: ${specLine}
- Certifications / docs: ${certLine}
- MOQ: ${moq}
- Lead time: about ${lead} days after deposit
- Price draft: ${priceLine}

${faqHints ? `Additional notes from our KB:\n${faqHints}\n` : ''}
Please note: quoted prices, payment terms and discounts in this draft are references only until approved by our sales manager.

Could you confirm target market, finish/packing, and preferred payment terms?

Best regards,
Pengjiang Export Desk
Jiangmen · China
`

  const draftSources: SourceCite[] = sources.length
    ? sources
    : [
        {
          kind: 'FAQ',
          label: '锁价与账期谁拍板？',
          detail: '草稿仅供参考，锁价/折扣/账期必须人工审核。',
        },
      ]

  const withDraft: Inquiry = {
    ...inquiry,
    draft,
    sources: draftSources,
    status: '草稿待审',
  }
  const qualityGate = reviewDraftQuality(withDraft, customer, product)
  hits.push(qualityGate.summary)

  return {
    draft,
    sources: draftSources,
    status: '草稿待审',
    hits,
    retrieveProvider: provider,
    qualityGate,
  }
}
