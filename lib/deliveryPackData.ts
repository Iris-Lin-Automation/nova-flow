/** 五金卫浴 · 客户独立交付包演示（虚构「江门蓬江·润泽卫浴」） */

export type DeliveryStepId = "scatter" | "pack" | "connect" | "ask" | "handover";

export const deliveryClient = {
  name: "润泽卫浴",
  fullName: "江门市润泽卫浴有限公司（演示）",
  industry: "五金卫浴 · 工贸一体",
  size: "外贸 2 人 + 跟单 1 人 + 老板",
  packName: "润泽卫浴 · AI 询盘知识库交付包 v1",
  cycle: "约 7–14 天轻量落地",
  priceHint: "单场景轻量版参考 ¥5,000–15,000",
};

export const scatterSources = [
  {
    id: "wechat",
    where: "老板微信",
    icon: "微",
    items: ["Carlos 问花洒样品", "Hans 比价越南厂", "老客户要账期截图"],
    pain: "人一走，聊天记录别人翻不到",
  },
  {
    id: "excel",
    where: "业务员电脑 Excel",
    icon: "表",
    items: ["客户报价表_最终版3.xlsx", "MOQ交期_2026.xlsx", "样品寄出记录"],
    pain: "文件名混乱，版本对不上",
  },
  {
    id: "pdf",
    where: "共享盘 / 邮箱附件",
    icon: "档",
    items: ["恒温花洒说明书.pdf", "CE 证书扫描件", "西语彩盒稿.ai"],
    pain: "新人找一份说明书要半小时",
  },
  {
    id: "qq",
    where: "QQ / 网盘",
    icon: "图",
    items: ["花洒尺寸图.zip", "包装刀版", "客户 Logo 源文件"],
    pain: "和报价、询盘对不上号",
  },
  {
    id: "brain",
    where: "老师傅脑子里",
    icon: "人",
    items: ["德规插头怎么回", "Net30 给谁可以", "漏水客诉话术"],
    pain: "请假/离职，回复质量直接掉",
  },
];

export const packFolders = [
  {
    path: "01_产品资料",
    files: ["PJ-SH-Thermostatic 规格卡.md", "花洒说明书_中英西.pdf", "认证与插头说明.md"],
  },
  {
    path: "02_客户台账",
    files: ["客户主数据.csv", "历史报价与交期.csv", "样品与寄送记录.csv"],
  },
  {
    path: "03_询盘与话术",
    files: ["标准询盘回复模板.md", "账期与付款话术.md", "客诉漏水处理SOP.md"],
  },
  {
    path: "04_接入配置",
    files: ["飞书机器人说明.md", "企微/微信接待边界.md", "权限与人工复核规则.md"],
  },
];

export const connectChannels = [
  {
    id: "feishu",
    name: "飞书",
    how: "建「润泽卫浴·询盘助手」机器人；业务群里 @助手 提问；结果可回写多维表格",
    who: "跟单 / 外贸新人 / 老板",
    boundary: "查资料、起草回复；锁价与账期必须人点确认",
  },
  {
    id: "wecom",
    name: "企业微信",
    how: "侧边栏或群机器人接入同一知识库；从客户会话一键调历史报价",
    who: "对外商务",
    boundary: "不自动对外发送；先出草稿，人点发送",
  },
  {
    id: "wechat",
    name: "个人微信（过渡）",
    how: "前期用「粘贴询盘 → 助手出草稿 → 复制回微信」；不直接接管私人号",
    who: "老板本人过渡期",
    boundary: "避免违规与封号风险；正式建议迁企微/飞书",
  },
];

export const askExamples = [
  {
    id: "q1",
    asker: "新人小王（飞书）",
    question: "Carlos 上次问的恒温花洒，样品费和寄西班牙怎么回？",
    hits: ["客户台账 · CasaAqua", "产品 · PJ-SH-Thermostatic", "话术 · 样品可退"],
    answer:
      "Carlos（CasaAqua，西班牙）首次询盘恒温花洒 PJ-SH-Thermostatic。\n参考：MOQ 800 · FOB 约 USD 22 · 样品可退、运费到 Valencia 到付或预付。\n可附西语说明书；中性包装后续可贴牌。\n草稿已生成，请外贸确认后发送。",
  },
  {
    id: "q2",
    asker: "跟单（飞书）",
    question: "德国 Hans 的水壶，德规插头和 CE 能不能做？800 台什么价？",
    hits: ["客户台账 · NordHaus", "产品 · PJ-Kettle-1.8L", "历史报价 USD 12.8"],
    answer:
      "可做德规插头 + 纸箱附 CE 文件。\n历史价 USD 12.8@500；800 台可报 USD 12.4（需主管确认）。\n本周下单约 25 天交期。\n已出英文草稿，锁价待人审。",
  },
  {
    id: "q3",
    asker: "老板（企微）",
    question: "客户要 Net 30，我们给不给？",
    hits: ["话术 · 账期规则", "客户信誉字段"],
    answer:
      "规则：新客户首单不支持账期；合作满 1 年且无逾期可申请 Net15/30，需主管审批。\n请先查该客户合作年限与逾期记录，再决定是否特批。",
  },
];

export const handoverChecklist = [
  { item: "飞书/企微机器人账号与权限表", owner: "你们 IT/行政 + 我方" },
  { item: "产品卡 + FAQ + 客户台账首批入库", owner: "业务员导出，我方清洗" },
  { item: "3 条真实历史询盘试跑（脱敏）", owner: "外贸提供，我方验收" },
  { item: "人工复核口：锁价 / 账期 / 对外发送", owner: "老板定规则" },
  { item: "操作手册 1 页 + 30 分钟交接培训", owner: "我方交付" },
  { item: "30 天内置信度微调（答错就改库）", owner: "双方" },
];

export const steps: {
  id: DeliveryStepId;
  n: string;
  title: string;
  subtitle: string;
}[] = [
  { id: "scatter", n: "01", title: "资料现在怎么散", subtitle: "先让老板看见痛点" },
  { id: "pack", n: "02", title: "收成独立交付包", subtitle: "按目录整理，可移交" },
  { id: "connect", n: "03", title: "接到飞书 / 企微", subtitle: "人在哪办公，助手就在哪" },
  { id: "ask", n: "04", title: "任何人都能问询盘", subtitle: "新人也能接住老客户" },
  { id: "handover", n: "05", title: "交到对方电脑上", subtitle: "留下什么、谁来维护" },
];
