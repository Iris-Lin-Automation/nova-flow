export type CaseDetail = {
  slug: string;
  status: "已落地" | "进行中";
  title: string;
  shortDesc: string;
  cover: string;
  tone: string;
  date: string;
  summary: string[];
  painTitle: string;
  pain: string;
  aiTitle: string;
  aiBlocks: { title: string; body: string }[];
  humanTitle: string;
  human: string;
  statusNote: string;
  extras?: { title: string; body: string }[];
};

export const caseDetails: CaseDetail[] = [
  {
    slug: "process-orchestration",
    status: "已落地",
    title: "采购跟单 Agent：链接进来，任务自动排；人只拍板和付款",
    shortDesc: "执行自动化，决策留给人",
    cover: "/images/ai/covers/process-orchestration.webp",
    tone: "from-violet-700 via-violet-950 to-fuchsia-900",
    date: "2026-05-30",
    summary: [
      "采购真正值钱的是选品判断和付款决策，不是反复抄规格、对 SKU、整理待购清单。",
      "Agent 可按链接拉取商品与规格，按数量生成可执行任务，并自动完成加车前的匹配动作。",
      "下单与付款始终人工确认，系统只做到“车里备好、结果可查”。",
    ],
    painTitle: "业务里最耗人的一段",
    pain:
      "常见路径是：打开商品页 → 手工抄标题规格 → 回表对 SKU → 填数量 → 再回平台逐项选规格加车。步骤清晰，但全是重复劳动，采购精力被锁在机械操作上。",
    aiTitle: "Agent 接手哪一段",
    aiBlocks: [
      {
        title: "1、链接解析成采购表",
        body: "粘贴商品链接后，自动提取标题、主图、规格、价格、库存与 SKU，整理成后续可加工的采购底表。",
      },
      {
        title: "2、数量确认后生成任务队列",
        body: "采购员只需在目标规格上填数量。系统过滤无效项，把缺链接、缺 SKU、数量异常单独记入跳过原因，避免脏任务混进执行。",
      },
      {
        title: "3、按任务自动匹配加车",
        body: "按任务表逐项匹配规格与数量并加入采购车，同时留下执行结果。边界固定：只加车，不代下单、不代付款。",
      },
    ],
    humanTitle: "人守住的三个口",
    human:
      "选什么货、买多少、付不付——这三个口留给团队。资料整理、SKU 对齐、任务生成和逐项加车交给 Agent。",
    statusNote:
      "✅ 已落地：采集 → 任务 → 加车链路可稳定跑通。支付前强制人工复核。对外演示仅使用脱敏数据。",
  },
  {
    slug: "report-automation",
    status: "已落地",
    title: "经营报表引擎：多源数据进，一份可决策报表出",
    shortDesc: "多表对齐，一键交付",
    cover: "/images/ai/covers/report-automation.webp",
    tone: "from-indigo-700 via-slate-950 to-violet-900",
    date: "2026-05-30",
    summary: [
      "销售、投放、成本、售后等多路数据进入统一计算层，自动对齐口径后输出交付报表。",
      "原先散落在模板和手工公式里的规则，改成可配置的代码口径，改一处即可全局生效。",
      "已完成端到端验证：字段级对账通过，双端环境可跑，不是演示稿。",
    ],
    painTitle: "报表为什么总在返工",
    pain:
      "各部门各自导出，再靠人往模板里拼。口径一变就要全链路重算，责任难追，时效也跟不上经营节奏。",
    aiTitle: "系统如何替掉拼表",
    aiBlocks: [
      {
        title: "1、多源汇入同一计算层",
        body: "销售、广告、成本、售后等数据统一接入，自动做字段对齐、聚合计算，直接产出可交付经营表。",
      },
      {
        title: "2、口径规则配置化",
        body: "把原先靠单元格记忆的逻辑固化成配置。改口径不再翻历史文件找“谁改过哪一格”。",
      },
    ],
    humanTitle: "人关注什么",
    human: "拿到报表看趋势、做判断、定动作。拼表、对口径、反复重跑交给系统。",
    statusNote:
      "✅ 已落地并持续跑批。含完整回归校验与字段级差异核对，可作为日常经营交付，而非 Demo。",
  },
  {
    slug: "data-flywheel",
    status: "进行中",
    title: "经营异常闭环：看见问题还不够，要盯到有结果",
    shortDesc: "发现 → 跟进 → 复盘",
    cover: "/images/ai/covers/issue-pipeline.jpg",
    tone: "from-amber-700 via-violet-950 to-purple-900",
    date: "2026-08-02",
    summary: [
      "把亏损、投放失控等异常先落成可回放的判定记录，而不是一句群聊提醒。",
      "一期已具备自动扫描、信号台账与观察看板。",
      "责任派发、到期复查与规则迭代仍在分期上线。",
    ],
    painTitle: "报表有了，问题为什么还在",
    pain:
      "很多团队能看见异常，却停在“知道发生了”。责任人不清、动作无留痕、有没有执行无人核、过一周是否改善无人复查，有效经验也沉淀不下来。",
    aiTitle: "闭环怎么转起来",
    aiBlocks: [
      {
        title: "1、每日扫描异常",
        body: "按已批准规则扫描持续亏损、投放失衡等信号，并保存规则版本与指标证据快照。",
      },
      {
        title: "2、问题推到责任人",
        body: "达标异常生成待办，经飞书送达对应运营/负责人；轻量问题可先进入观察池，避免全部重流程。",
      },
      {
        title: "3、人选动作，系统组织信息",
        body: "运营在投放、定价、商品、供应链、售后等选项中确认动作并补参数。Agent 负责整理上下文，人不丢决策权。",
      },
      {
        title: "4、核对“说了”和“做了”",
        body: "次日用数据核验可验证动作；无法完全用数据证明的，会明确标注核验边界，不夸大结论。",
      },
      {
        title: "5、到期自动看结果",
        body: "复查日对比动作前后表现，区分改善、无效、恶化或数据未齐，并回执责任人。",
      },
      {
        title: "6、有效做法进入下一轮",
        body: "按问题类型 × 动作 × 结果复盘，系统给出规则调整建议，经人工批准并影子验证后再放行。",
      },
    ],
    humanTitle: "哪些权必须留在人手里",
    human:
      "规则与扫描频率由业务负责人定；动作由责任人确认；关键工单需复核；规则变更先影子跑再放行；证据不足时不强行下结论。",
    statusNote:
      "进行中：扫描、台账与观察看板已可用；完整派单、核验、复查与规则学习按阶段推进。",
  },
  {
    slug: "audit-workpaper",
    status: "已落地",
    title: "财务审计辅助：多维成本全表体检，异常分级后人签字",
    shortDesc: "全表体检，分级复核",
    cover: "/images/ai/covers/audit-workpaper.jpg",
    tone: "from-emerald-800 via-slate-950 to-violet-900",
    date: "2026-05-30",
    summary: [
      "把多级成本全表交给 AI 做批量实测，按高/中/低优先级标出异常，并生成可追溯底稿与结论稿。",
      "人按优先级处理：紧急的追，存疑的问，低优先级的留档。",
      "AI 负责筛查与成稿，签字与背书始终是人的责任。",
    ],
    painTitle: "人工全表审计卡在哪",
    pain:
      "物流、包材、库存、租金、人力等多项三级成本，逐项拉数、对口径、找异常，耗时长且容易漏检。",
    aiTitle: "AI 补上哪一段产能",
    aiBlocks: [
      {
        title: "1、批量实测 + 优先级标注",
        body: "对全表执行多项核对规则，按紧急程度分级标记异常，同时输出可溯源底稿与结论文稿，方便人按优先级推进。",
      },
    ],
    humanTitle: "人最后做决定",
    human:
      "核实异常是真实风险还是口径差异，确认处理路径，完成最终签字。AI 不替代背书。",
    statusNote:
      "✅ 已落地：多项全表实测通过，底稿与结论可归档。签字权与最终判断保留在财务/审计侧。",
    extras: [
      {
        title: "延伸：试算不平衡时的差异定位",
        body: "把试算表交给系统，辅助定位差额来源并给出调平路径建议；人确认分录合理性后落账。已在实务场景跑通。",
      },
      {
        title: "延伸：财审高频场景方法库",
        body: "沉淀凭证复核、往来对账、成本拆分、流水分类、异常标注、报告起草等常用提问与复核清单，便于团队复用。",
      },
    ],
  },
  {
    slug: "agent-orchestration",
    status: "已落地",
    title: "多 Agent 调度中枢：排队、定时、产物回写飞书",
    shortDesc: "统一调度，不丢任务",
    cover: "/images/ai/covers/agent-orchestration.jpg",
    tone: "from-fuchsia-700 via-violet-950 to-indigo-900",
    date: "2026-05-30",
    summary: [
      "消息排队、定时触发、产物回写飞书，是多条业务 Agent 共用的运行底座。",
      "忙时自动排队，不丢指令；到点触发，结果落到指定空间。",
      "经营清单、电商报表等流程都挂在同一套调度上。",
    ],
    painTitle: "单点脚本为什么撑不起公司",
    pain:
      "多人同时下指令容易互相抢跑；产物生成后若不能稳定进群/进盘，Agent 就只是个人工具，成不了团队基础设施。",
    aiTitle: "底座解决什么",
    aiBlocks: [
      {
        title: "1、编排核心 + 多人队列",
        body: "统一调度各业务 Agent；协同侧排队消费指令，高峰期不丢消息、不互相覆盖。",
      },
      {
        title: "2、定时任务 + 产物直达",
        body: "按计划触发任务，完成后把结果写入飞书指定位置。经营清单、报表任务共用这一层。",
      },
    ],
    humanTitle: "人如何验收",
    human: "收到通知后核对产物是否符合预期；有问题打回重跑即可。",
    statusNote: "✅ 已落地：队列调度与产物回写完成端到端验证，可支撑多业务并行。",
  },
  {
    slug: "qa-knowledge-base",
    status: "已落地",
    title: "企业知识问答：制度 SOP 秒回，答案自带出处",
    shortDesc: "秒回带出处，答不了转人",
    cover: "/images/ai/covers/qa-knowledge-base.jpg",
    tone: "from-purple-700 via-zinc-950 to-violet-900",
    date: "2026-05-30",
    summary: [
      "把制度、话术、产品资料、SOP 纳入统一知识库，员工用口语直接提问。",
      "系统检索原文作答并附出处；超出范围自动转人工。",
      "重复答疑从“找人”变成“查库”，新人上手更快。",
    ],
    painTitle: "知识散落带来的隐性成本",
    pain:
      "制度没人翻、SOP 散在群里、新人靠老员工陪答。同一问题反复占用业务时间，损耗不上报表，却天天发生。",
    aiTitle: "问答链路怎么建",
    aiBlocks: [
      {
        title: "1、文档批量入库",
        body: "制度、客服话术、产品说明、SOP 等按目录导入飞书/企业知识库，形成可检索资产。",
      },
      {
        title: "2、口语提问，引用原文回答",
        body: "员工直接问；系统检索相关段落作答并标明出处。超范围问题转人工，避免假答。",
      },
    ],
    humanTitle: "人维护什么",
    human:
      "持续更新知识源；处理边界疑难。制度变更后及时换文档，问答质量才稳。",
    statusNote:
      "✅ 已落地：可按现有飞书文档体系接入。效果随知识维护质量提升而增强。",
  },
];

export function getCaseBySlug(slug: string) {
  return caseDetails.find((item) => item.slug === slug);
}
