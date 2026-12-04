import type { FollowUpIntent, FollowUpTask, Inquiry } from './types'

export function detectIntent(text: string): FollowUpIntent {
  const t = text.toLowerCase()
  if (/order|po\b|place.*(order|po)|准备下单|下单|pi\b|proforma/i.test(t)) return '已下单意向'
  if (/sample|样品|prototype/i.test(t)) return '要样品'
  if (/too (high|expensive)|discount|cheaper|砍价|降价|比价|vietnam|competitor/i.test(t))
    return '砍价'
  if (/lead time|交期|when.*(ship|deliver)|eta/i.test(t)) return '确认交期'
  if (/quote|price|fob|报价|多少钱/i.test(t)) return '要报价'
  if (/later|not now|no interest|再联系|不考虑/i.test(t)) return '冷淡'
  return '其它'
}

export function suggestFollowUpAction(intent: FollowUpIntent, inquiry: Inquiry): string {
  switch (intent) {
    case '要样品':
      return `T+1 确认样品费与快递到 ${inquiry.country}；寄出后回传运单号`
    case '砍价':
      return 'T+0 核对成本后给出可审批阶梯价；强调认证/交期差异'
    case '确认交期':
      return `T+0 锁产线排期，书面确认约 ${inquiry.productSku} 交期`
    case '要报价':
      return 'T+0 出 PI 草稿并提交人工锁价'
    case '已下单意向':
      return 'T+0 发 PI + 定金账户；T+1 跟定金到账'
    case '冷淡':
      return 'T+7 轻量跟进一次规格更新/展会档期，勿频繁催'
    default:
      return 'T+2 跟进是否还需要规格册或正式报价'
  }
}

export function daysFromNow(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} 09:00`
}

export function dueAtForIntent(intent: FollowUpIntent): string {
  switch (intent) {
    case '已下单意向':
    case '砍价':
    case '要报价':
    case '确认交期':
      return daysFromNow(0)
    case '要样品':
      return daysFromNow(1)
    case '冷淡':
      return daysFromNow(7)
    default:
      return daysFromNow(2)
  }
}

export function buildFollowUpFromReply(
  inquiry: Inquiry,
  replyText: string,
): { inquiryPatch: Partial<Inquiry>; task: FollowUpTask } {
  const intent = detectIntent(replyText)
  const action = suggestFollowUpAction(intent, inquiry)
  const dueAt = dueAtForIntent(intent)
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`

  return {
    inquiryPatch: {
      lastCustomerReply: replyText,
      lastCustomerReplyAt: stamp,
      followUpIntent: intent,
      followUpAction: action,
      nextFollowUpAt: dueAt,
      status: inquiry.status === '已关闭' ? inquiry.status : '跟进中',
    },
    task: {
      id: `fu-${Date.now()}`,
      inquiryId: inquiry.id,
      company: inquiry.company,
      dueAt,
      intent,
      action,
      done: false,
      createdAt: stamp,
    },
  }
}
