/** 站外询盘中枢 · 并入 Nova Flow 的可展开演示 */

export type InquiryWbStepId =
  | "pain"
  | "center"
  | "match"
  | "draft"
  | "follow"
  | "open";

export const inquiryWbClient = {
  name: "站外询盘中枢",
  fullName: "江门工贸一体 · 站外询盘处理中枢（演示）",
  size: "外贸业务 + 老板审价",
  cycle: "云端落库 · 可本地部署",
};

export const inquiryWbSteps: Array<{
  id: InquiryWbStepId;
  n: string;
  title: string;
  subtitle: string;
}> = [
  { id: "pain", n: "01", title: "现在怎么散", subtitle: "先让老板看见痛点" },
  { id: "center", n: "02", title: "询盘进台", subtitle: "待回复队列 · 去重" },
  { id: "match", n: "03", title: "认客户找资料", subtitle: "档案 + 知识库" },
  { id: "draft", n: "04", title: "英文草稿", subtitle: "质量闸门 · 人审" },
  { id: "follow", n: "05", title: "跟进提醒", subtitle: "意图 → 下一步" },
  { id: "open", n: "06", title: "打开完整台", subtitle: "可点全站演示" },
];

export const inquiryPainPoints = [
  {
    where: "邮箱 / 展会 / WhatsApp",
    items: ["询盘进了没人认老客", "不知道哪个该先回", "同客户多渠道重复回"],
    pain: "站外询盘散落，不是缺获客工具",
  },
  {
    where: "微信 / 展会名片",
    items: ["展后一堆名片", "回厂靠人记"],
    pain: "差旅花了，跟进沉底",
  },
  {
    where: "网盘 / 旧电脑",
    items: ["规格表、认证、历史报价散落"],
    pain: "回一封英文要翻半小时",
  },
];

export const inquiryFlowCaps = [
  { title: "询盘中心", body: "24h 待回复队列，超时标红；同客户多渠道提示去重。" },
  { title: "客户档案", body: "历史报价、采购、沟通留在本台，不另搬系统。" },
  { title: "产品知识库", body: "规格/认证可检索，草稿带来源。" },
  { title: "AI 回复助手", body: "出英文草稿 + 缺项/风险/打分闸门；人审后才放行。" },
  { title: "跟进提醒", body: "识别要样品/砍价/下单意向，生成待办。" },
  { title: "通道接入", body: "邮件优先；WhatsApp 可二期挂接（当前可模拟）。" },
];
