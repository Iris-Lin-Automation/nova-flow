export type InquiryStatus =
  | '新询盘'
  | '已识别'
  | '资料匹配'
  | '草稿待审'
  | '报价审核中'
  | '跟进中'
  | '已成交'
  | '已关闭'

export type UrgencyLabel = '普通' | '关注' | '紧切'

export type DocType = '产品目录' | '规格表' | 'PDF' | '认证文件' | '包装稿' | 'FAQ'

export type FollowUpIntent =
  | '要报价'
  | '要样品'
  | '砍价'
  | '确认交期'
  | '冷淡'
  | '已下单意向'
  | '其它'

export interface Product {
  id: string
  sku: string
  nameZh: string
  nameEn: string
  category: string
  material: string
  finish: string
  certs: string[]
  moq: string
  leadTimeDays: number
  publicPriceHint: string
  keySpecs: string[]
  oem: boolean
}

export interface ProductDoc {
  id: string
  productId: string
  name: string
  type: DocType
  size: string
  updatedAt: string
  note: string
  /** Optional text extracted / pasted for local RAG */
  content?: string
}

export interface QuoteRecord {
  id: string
  date: string
  productSku: string
  qty: number
  unitPriceUsd: number
  incoterm: string
  result: string
}

export interface PurchaseRecord {
  id: string
  date: string
  productSku: string
  qty: number
  amountUsd: number
  note: string
}

export interface CommRecord {
  id: string
  date: string
  channel: 'Email' | 'WhatsApp' | '展会' | '电话'
  summary: string
}

export interface Customer {
  id: string
  company: string
  country: string
  contact: string
  email: string
  tags: string[]
  notes: string
  quotes: QuoteRecord[]
  purchases: PurchaseRecord[]
  communications: CommRecord[]
}

export interface Inquiry {
  id: string
  receivedAt: string
  customerId: string | null
  company: string
  country: string
  contact: string
  productSku: string
  productName: string
  qty: number
  status: InquiryStatus
  subject: string
  body: string
  channel: 'Email' | 'WhatsApp' | '国际站'
  matchedDocIds: string[]
  draft?: string
  sources?: SourceCite[]
  reviewNote?: string
  /** 发送前质量闸门（草稿生成时写入） */
  qualityGate?: {
    score: number
    missing: string[]
    risks: string[]
    summary: string
    readyToSend: boolean
  }
  /** 0–10 urgency score */
  urgencyScore?: number
  urgencyLabel?: UrgencyLabel
  nextFollowUpAt?: string
  channelMessageId?: string
  emailFrom?: string
  lastCustomerReplyAt?: string
  lastCustomerReply?: string
  followUpIntent?: FollowUpIntent
  followUpAction?: string
  overdue?: boolean
}

export interface SourceCite {
  kind: '客户档案' | '产品资料' | 'FAQ' | '历史报价' | '知识库'
  label: string
  detail: string
  docId?: string
  score?: number
}

export interface FaqItem {
  id: string
  q: string
  aZh: string
  aEn: string
  tags: string[]
}

export interface FollowUpTask {
  id: string
  inquiryId: string
  company: string
  dueAt: string
  intent: FollowUpIntent
  action: string
  done: boolean
  createdAt: string
}

export interface IngestEmailPayload {
  from: string
  fromName?: string
  subject: string
  body: string
  receivedAt?: string
  messageId?: string
}

export interface WhatsAppWebhookPayload {
  event: 'message.inbound' | 'message.outbound' | 'conversation.assigned'
  messageId: string
  from: string
  fromName?: string
  text: string
  companyHint?: string
  countryHint?: string
  receivedAt?: string
}
