import type { Customer, Inquiry, UrgencyLabel } from './types'

const HOT_WORDS =
  /vietnam|competitor|比价|竞品|this week|本周|urgent|asap|po this week|net30|sample feedback|reorder|复购|下单/i

export function scoreInquiry(
  inquiry: Inquiry,
  customer?: Customer,
): { urgencyScore: number; urgencyLabel: UrgencyLabel; overdue: boolean } {
  let score = 0

  if (customer) {
    if (customer.purchases.length) score += 3
    if (customer.tags.some((t) => /老客户|复购/.test(t))) score += 2
    if (customer.tags.includes('新客')) score += 1
  }

  if (inquiry.qty >= 800) score += 2
  else if (inquiry.qty >= 400) score += 1

  if (inquiry.productSku && inquiry.productSku !== 'UNKNOWN') score += 1

  const blob = `${inquiry.subject}\n${inquiry.body}`
  if (HOT_WORDS.test(blob)) score += 2
  if (/price|quote|FOB|报价|样品|sample/i.test(blob)) score += 1

  if (inquiry.channel === 'WhatsApp') score += 1

  const overdue = isOverdue(inquiry)
  if (overdue) score += 2

  score = Math.min(10, score)

  let urgencyLabel: UrgencyLabel = '普通'
  if (score >= 7) urgencyLabel = '紧切'
  else if (score >= 4) urgencyLabel = '关注'

  return { urgencyScore: score, urgencyLabel, overdue }
}

export function isOverdue(inquiry: Inquiry, now = Date.now()): boolean {
  if (['已成交', '已关闭'].includes(inquiry.status)) return false
  const received = Date.parse(inquiry.receivedAt.replace(' ', 'T'))
  if (Number.isNaN(received)) return false

  const hours = (now - received) / 36e5
  const pendingReply = ['新询盘', '已识别', '资料匹配', '草稿待审', '报价审核中'].includes(
    inquiry.status,
  )
  if (pendingReply && hours >= 24) return true

  if (inquiry.nextFollowUpAt) {
    const due = Date.parse(inquiry.nextFollowUpAt.replace(' ', 'T'))
    if (!Number.isNaN(due) && due < now && inquiry.status === '跟进中') return true
  }

  return false
}

export function applyScores(
  inquiries: Inquiry[],
  getCustomer: (id: string | null | undefined) => Customer | undefined,
): Inquiry[] {
  return inquiries.map((inq) => {
    const scored = scoreInquiry(inq, getCustomer(inq.customerId))
    return { ...inq, ...scored }
  })
}

export function sortByUrgency(inquiries: Inquiry[]): Inquiry[] {
  return [...inquiries].sort((a, b) => {
    const sa = a.urgencyScore ?? 0
    const sb = b.urgencyScore ?? 0
    if (sb !== sa) return sb - sa
    if ((b.overdue ? 1 : 0) !== (a.overdue ? 1 : 0)) return (b.overdue ? 1 : 0) - (a.overdue ? 1 : 0)
    return b.receivedAt.localeCompare(a.receivedAt)
  })
}
