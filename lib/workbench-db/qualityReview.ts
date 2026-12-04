import type { Customer, Inquiry, Product } from "./types";

export interface QualityGate {
  score: number;
  missing: string[];
  risks: string[];
  summary: string;
  readyToSend: boolean;
}

/** 发送前质量闸门：缺项 + 风险 + 打分（人审前可见） */
export function reviewDraftQuality(
  inquiry: Inquiry,
  customer?: Customer,
  product?: Product,
): QualityGate {
  const missing: string[] = [];
  const risks: string[] = [];
  const blob = `${inquiry.subject}\n${inquiry.body}\n${inquiry.draft ?? ""}`;

  if (!inquiry.productSku || inquiry.productSku === "UNKNOWN") {
    missing.push("未确认产品 SKU");
  }
  if (!inquiry.qty || inquiry.qty <= 0) {
    missing.push("未确认采购数量");
  }
  if (!/pack|包装|finish|表面|market|市场|plug|插头/i.test(blob)) {
    missing.push("未确认目标市场 / 包装或插头规格");
  }
  if (!/payment|TT|T\/T|LC|账期|deposit|定金|Net\s*\d+/i.test(blob)) {
    missing.push("客户未明确付款方式 / 账期");
  }
  if (!customer) {
    missing.push("未建档客户（缺历史报价与沟通）");
  }
  if (!product) {
    missing.push("知识库未命中产品档案");
  } else if (!product.certs.length) {
    missing.push("产品认证信息缺失");
  }

  if (/price|USD|FOB|报价|unit/i.test(inquiry.draft ?? "")) {
    risks.push("草稿含参考价：锁价 / 折扣须人工拍板");
  }
  if (/payment|Net\s*\d+|账期|LC|T\/T/i.test(inquiry.draft ?? "")) {
    risks.push("草稿涉及账期或付款条款：须业务确认");
  }
  if (/cert|CE|UL|认证/i.test(blob) && !(product?.certs.length)) {
    risks.push("客户问认证，但资料库无对应证书条目");
  }
  if (customer?.tags.includes("新客")) {
    risks.push("新客：勿承诺账期或大额折扣");
  }
  if (/vietnam|competitor|比价|竞品/i.test(blob)) {
    risks.push("客户在比价：回复口径与交期需谨慎");
  }

  let score = 88;
  score -= missing.length * 10;
  score -= risks.length * 6;
  if (inquiry.sources?.length) score += 4;
  if (customer?.quotes.some((q) => q.productSku === inquiry.productSku)) score += 4;
  score = Math.max(25, Math.min(98, score));

  const readyToSend = missing.length === 0 && score >= 70;

  const summary = readyToSend
    ? `质量分 ${score}：缺项已清，仍须人审后发出`
    : `质量分 ${score}：有 ${missing.length} 项缺失、${risks.length} 条风险，禁止直接当正式报价`;

  return { score, missing, risks, summary, readyToSend };
}
