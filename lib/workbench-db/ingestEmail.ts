import type { Customer, Inquiry, Product, ProductDoc } from './types'
import { matchCustomer, matchProduct, parseEmailFrom } from './matchCustomer'
import { scoreInquiry } from './score'

export interface IngestEmailInput {
  from: string
  fromName?: string
  subject: string
  body: string
  receivedAt?: string
  messageId?: string
}

function guessCountry(text: string): string {
  if (/germany|deutschland|gmbh/i.test(text)) return '德国'
  if (/spain|españa|sl\b/i.test(text)) return '西班牙'
  if (/vietnam|viet nam/i.test(text)) return '越南'
  if (/usa|united states|llc/i.test(text)) return '美国'
  return '未知'
}

function guessQty(text: string): number {
  const m = text.match(/(\d[\d,]*)\s*(pcs|pieces|sets|units|台|套)/i)
  if (m) return Number(m[1].replace(/,/g, ''))
  const n = text.match(/\b(\d{3,5})\b/)
  return n ? Number(n[1]) : 100
}

export function ingestEmailToInquiry(
  input: IngestEmailInput,
  customers: Customer[],
  products: Product[],
  docs: ProductDoc[],
): Inquiry {
  const parsed = parseEmailFrom(input.from)
  const email = parsed.email
  const contact = input.fromName || parsed.name || email.split('@')[0]
  const blob = `${input.subject}\n${input.body}\n${input.from}`

  const customer = matchCustomer(customers, {
    email,
    company: input.subject,
    contact,
  })
  // try company from body signature lines
  const companyMatch =
    customer?.company ||
    input.body.match(/([A-Z][A-Za-z0-9 &.-]{2,}(?:GmbH|SL|Ltd|LLC|Co\.?,? Ltd))/)?.[1] ||
    contact

  const product = matchProduct(products, blob)
  const matchedDocIds = docs
    .filter((d) => !product || d.productId === product.id)
    .slice(0, 3)
    .map((d) => d.id)

  const now = input.receivedAt || formatNow()
  const base: Inquiry = {
    id: `inq-mail-${Date.now()}`,
    receivedAt: now,
    customerId: customer?.id ?? null,
    company: typeof companyMatch === 'string' ? companyMatch : String(companyMatch),
    country: customer?.country || guessCountry(blob),
    contact: customer?.contact || contact,
    productSku: product?.sku || 'UNKNOWN',
    productName: product?.nameZh || '待识别产品',
    qty: guessQty(blob),
    status: customer ? '已识别' : '新询盘',
    subject: input.subject || '(no subject)',
    body: input.body,
    channel: 'Email',
    matchedDocIds,
    channelMessageId: input.messageId || `email-${Date.now()}`,
    emailFrom: email || input.from,
  }

  const scored = scoreInquiry(base, customer)
  return { ...base, ...scored }
}

function formatNow(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
