export const demoTabs = [
  {
    slug: "delivery",
    label: "交付包",
    title: "五金卫浴交付包：资料怎么散 → 怎么收 → 接到飞书/企微",
    lead: "给老板看「搬到我们公司」到底交什么：散落微信/Excel/PDF → 独立交付包目录 → 飞书企微接入 → 新人也能问询盘。",
  },
  {
    slug: "inquiry",
    label: "站外询盘中枢",
    title: "站外询盘中枢：进台 → 认客户 → 草稿闸门 → 人审 → 跟进",
    lead: "只做询盘进来之后这一段（邮件 / WhatsApp / 展会），不做挖客户群发。可按步骤看队列、草稿闸门与人审，末步打开完整工作台。",
  },
  {
    slug: "listing",
    label: "多语言内容",
    title: "中文参数一键出英/西 Listing",
    lead: "工厂转跨境最痛的内容产能：标题、五点、详情按出口模板生成，人只做终审。",
  },
  {
    slug: "report",
    label: "经营报表",
    title: "真实录屏：经营报表自动运行",
    lead: "在飞书里说一句「处理 5 月经营报表」，数据拉取、口径计算、Excel 回写都自动完成，人只看结果。",
  },
  {
    slug: "qianchuan",
    label: "千川 / 抖店",
    title: "千川 / 抖店经营仪表盘，晨报直接进飞书。",
    lead: "还在每天手动登后台、导数据、Excel 算 ROI、再截图发给老板？这套脚本把 2–3 小时手工活，压缩成飞书里 10 分钟看异常。",
  },
  {
    slug: "logistics",
    label: "物流追踪",
    title: "运单自动盯进度，延误滞留自动通知调度",
    lead: "单号进群后自动抓节点；到港、延误、滞留生成卡片推人。调度只处理改约和客诉。",
  },
  {
    slug: "trade",
    label: "外贸规格",
    title: "规格关税秒问秒回，客户需求自动记成一行",
    lead: "口语查规格带出处，询盘自动摘要进台账。锁价和交期仍由人确认。",
  },
] as const;

export type DemoSlug = (typeof demoTabs)[number]["slug"];

export function isDemoSlug(value: string): value is DemoSlug {
  return demoTabs.some((item) => item.slug === value);
}
