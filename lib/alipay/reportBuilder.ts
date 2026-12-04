import type { Customer, FollowUpTask, Inquiry } from "@/lib/workbench-db/types";

export function buildDeliveryReportBody(input: {
  inquiries: Inquiry[];
  customers: Customer[];
  followUps: FollowUpTask[];
}) {
  const lines: string[] = [];
  lines.push("# 询盘交付报告包");
  lines.push("");
  lines.push(`生成时间：${new Date().toISOString()}`);
  lines.push(`覆盖询盘：${input.inquiries.length} 条`);
  lines.push("");
  lines.push("---");
  lines.push("");

  for (const inq of input.inquiries) {
    const customer = input.customers.find((c) => c.id === inq.customerId);
    const tasks = input.followUps.filter((f) => f.inquiryId === inq.id);
    lines.push(`## ${inq.company} · ${inq.country}`);
    lines.push("");
    lines.push(`- 询盘 ID：${inq.id}`);
    lines.push(`- 联系人：${inq.contact}`);
    lines.push(`- 渠道：${inq.channel}`);
    lines.push(`- 产品：${inq.productName} (${inq.productSku}) × ${inq.qty}`);
    lines.push(`- 状态：${inq.status}`);
    lines.push(`- 紧切：${inq.urgencyLabel}${inq.overdue ? " · 超时" : ""}`);
    if (customer?.notes) lines.push(`- 客户备注：${customer.notes}`);
    if (customer?.tags?.length) lines.push(`- 客户标签：${customer.tags.join(" / ")}`);
    lines.push("");
    lines.push("### 客户来信摘要");
    lines.push("");
    lines.push(`主题：${inq.subject}`);
    lines.push("");
    lines.push(inq.body.slice(0, 800));
    lines.push("");
    if (inq.draft) {
      lines.push("### 英文报价草稿要点");
      lines.push("");
      lines.push(inq.draft);
      lines.push("");
    }
    if (inq.qualityGate) {
      lines.push("### 质量闸门");
      lines.push("");
      lines.push(`分数：${inq.qualityGate.score}`);
      lines.push(inq.qualityGate.summary);
      if (inq.qualityGate.missing?.length) {
        lines.push("缺失：");
        for (const m of inq.qualityGate.missing) lines.push(`- ${m}`);
      }
      if (inq.qualityGate.risks?.length) {
        lines.push("风险：");
        for (const r of inq.qualityGate.risks) lines.push(`- ${r}`);
      }
      lines.push("");
    }
    if (inq.sources?.length) {
      lines.push("### 资料来源");
      lines.push("");
      for (const s of inq.sources) {
        lines.push(`- [${s.kind}] ${s.label} — ${s.detail}`);
      }
      lines.push("");
    }
    if (tasks.length) {
      lines.push("### 跟进动作");
      lines.push("");
      for (const t of tasks) {
        lines.push(
          `- ${t.done ? "[已完成]" : "[待办]"} ${t.action} · 截止 ${t.dueAt}${t.intent ? ` · 意向 ${t.intent}` : ""}`,
        );
      }
      lines.push("");
    }
    lines.push("---");
    lines.push("");
  }

  lines.push("_本报告由站外询盘中枢生成，锁价/账期仍以人工确认为准。_");
  lines.push("");
  return lines.join("\n");
}

export const DEMO_REPORT = {
  id: "demo-report-payathon",
  title: "Payathon 演示 · 询盘交付报告包（非真实交易）",
  inquiryIds: ["inq1", "inq2", "inq3"],
  body: `# 询盘交付报告包（评委演示样例）

生成时间：演示预置
覆盖询盘：3 条
说明：本报告为 Payathon Demo Mode 预置成果，**不是真实支付宝订单交付**。

---

## NordHaus Trading GmbH · 德国

- 询盘 ID：inq1
- 联系人：Hans Mueller
- 渠道：Email
- 产品：不锈钢电热水壶 1.8L (PJ-Kettle-1.8L) × 800
- 状态：草稿待审
- 意向：要报价 · 比价 + 德规插头 + CE

### 英文报价草稿要点

Dear Hans,

Thank you for the sample feedback on PJ-Kettle-1.8L.

1) German Schuko plug and CE documents in each carton are available.
2) Working draft FOB Jiangmen for 800 pcs is USD 12.60 / pc (reference only — final price needs manager lock before PI).
3) Lead time is about 25 days after deposit confirmation if PO is placed this week.

### 质量闸门

分数：78
德规/CE 可支持；参考价已出，账期未确认，比价场景需人审后发出。
缺失：
- 客户未明确付款方式 / 账期
风险：
- 草稿含参考价：锁价 / 折扣须人工拍板
- 客户在比价：回复口径与交期需谨慎

### 跟进动作

- [待办] 确认德规插头与 CE 纸箱印刷，并请经理锁 FOB · 截止 2026-11-09 17:00 · 意向 要报价

---

## CasaAqua Bathroom SL · 西班牙

- 询盘 ID：inq2
- 联系人：Carlos Ruiz
- 渠道：Email
- 产品：恒温花洒套装 (PJ-SH-Thermostatic) × 800
- 状态：草稿待审
- 意向：要样品 · 西语资料 + 中性包装

### 英文报价草稿要点

Dear Carlos,

Spanish manual and packaging artwork are available.
MOQ 200 sets; working draft FOB Jiangmen USD 22.00 / set (reference — manager approval required).
Neutral / private-label packing supported; artwork lead time 7–10 days.

### 质量闸门

分数：82
西语资料与中性包装可交付；样品运费与账期仍需确认。
缺失：
- 客户未明确付款方式 / 账期

### 跟进动作

- [待办] 确认 Valencia 收件地址并报价样品运费 · 截止 2026-11-08 12:00 · 意向 要样品

---

## Mekong Home Co., Ltd · 越南

- 询盘 ID：inq3
- 联系人：An Nguyen
- 渠道：WhatsApp
- 产品：双控淋浴混水阀 (JT013850P11) × 1500
- 状态：跟进中
- 意向：已下单意向 · 复购 + Net30

### 英文报价草稿要点

Dear An,

For 1,500 sets FOB Jiangmen, previous unit price USD 8.90 as starting point, subject to brass cost confirmation.
Lead time about 22 days. Net30 subject to manager approval on PI.

### 质量闸门

分数：84
复购路径清晰；沿用历史价与 Net30 均需经理在 PI 上确认。
风险：
- 草稿含参考价：锁价 / 折扣须人工拍板
- 草稿涉及账期或付款条款：须业务确认

### 跟进动作

- [待办] 核黄铜成本后出正式 PI，并确认 Net30 · 截止 2026-11-07 10:00 · 意向 已下单意向

---

_本报告由站外询盘中枢生成（Demo），锁价/账期仍以人工确认为准。_
`,
};

export const DEMO_ORDERS = [
  {
    outTradeNo: "DEMO-PAYATHON-REPORT-001",
    productCode: "report_pack",
    subject: "演示样例·询盘交付报告包（非真实交易）",
    totalAmount: "0.01",
    status: "PAID",
    env: "demo",
    tradeNo: null,
    note: "演示非真实交易，不可用于参赛提交",
  },
];
