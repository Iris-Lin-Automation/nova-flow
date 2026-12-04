import type { Customer, FaqItem, FollowUpTask, Inquiry, Product, ProductDoc } from './types'

export const products: Product[] = [
  {
    id: 'p1',
    sku: 'JT018431P11',
    nameZh: '壁挂双把面盆龙头',
    nameEn: 'Dual Handle Wall Mounted Basin Mixer',
    category: '面盆龙头',
    material: 'Solid Brass',
    finish: 'Chrome',
    certs: ['UPC', 'ISO9001', 'ISO14000'],
    moq: '1 Set',
    leadTimeDays: 25,
    publicPriceHint: '询价 / Ask for quote',
    keySpecs: [
      'Wall mounted, dual handle, 3 holes',
      'Flühs ceramic cartridge',
      'NEOPERL aerator / 1.2 GPM',
      'Spout reach 186 mm · faceplate 270×75 mm',
    ],
    oem: true,
  },
  {
    id: 'p2',
    sku: 'JT016170P11',
    nameZh: '瀑布高脚面盆龙头',
    nameEn: 'Bath Waterfall Raised Basin Faucet',
    category: '面盆龙头',
    material: 'Solid Brass',
    finish: 'Chrome',
    certs: ['UPC', 'ISO9001', 'ISO14000'],
    moq: '1 Set',
    leadTimeDays: 28,
    publicPriceHint: '询价 / Ask for quote',
    keySpecs: [
      'Deck mounted, single hole waterfall',
      'Hungary ceramic cartridge',
      'German aerator 1.2 GPM',
    ],
    oem: true,
  },
  {
    id: 'p3',
    sku: 'PJ-SH-Thermostatic',
    nameZh: '恒温花洒套装',
    nameEn: 'Thermostatic Shower Set',
    category: '淋浴套装',
    material: 'Solid Brass + ABS',
    finish: 'Chrome',
    certs: ['CE', 'ISO9001'],
    moq: '200 Sets',
    leadTimeDays: 30,
    publicPriceHint: '历史参考 USD 22.0 @ MOQ 800',
    keySpecs: [
      'Thermostatic valve, rain + handheld',
      'Spanish / English manual available',
      'Neutral packing for private label',
      'FOB Jiangmen',
    ],
    oem: true,
  },
  {
    id: 'p4',
    sku: 'PJ-Kettle-1.8L',
    nameZh: '不锈钢电热水壶 1.8L',
    nameEn: 'Stainless Steel Electric Kettle 1.8L',
    category: '小家电',
    material: 'SS304',
    finish: 'Brushed',
    certs: ['CE', 'GS'],
    moq: '500 pcs',
    leadTimeDays: 25,
    publicPriceHint: '历史参考 USD 12.8 @ MOQ 500',
    keySpecs: [
      '1.8L · 220–240V',
      'German Schuko plug available',
      'CE docs can ship in carton',
      'FOB Jiangmen',
    ],
    oem: true,
  },
  {
    id: 'p5',
    sku: 'JT013850P11',
    nameZh: '双控淋浴混水阀',
    nameEn: 'Shower Mixer Valve Dual Control',
    category: '淋浴阀',
    material: 'Solid Brass (low-lead)',
    finish: 'Chrome',
    certs: ['UPC', 'ISO9001', 'ISO14000'],
    moq: '1 Set',
    leadTimeDays: 22,
    publicPriceHint: '询价 / Ask for quote',
    keySpecs: [
      'In-wall dual control',
      'Min pressure 0.2 bar',
      'Backplate 70×43 mm',
    ],
    oem: true,
  },
]

export const productDocs: ProductDoc[] = [
  {
    id: 'd1',
    productId: 'p1',
    name: 'JT018431P11 规格表.xlsx',
    type: '规格表',
    size: '86 KB',
    updatedAt: '2026-10-12',
    note: '含尺寸与阀芯配置',
  },
  {
    id: 'd2',
    productId: 'p1',
    name: 'Basin Mixer Catalog 2026.pdf',
    type: '产品目录',
    size: '4.2 MB',
    updatedAt: '2026-09-28',
    note: '面盆龙头系列画册',
  },
  {
    id: 'd3',
    productId: 'p1',
    name: 'UPC Certificate Scan.pdf',
    type: '认证文件',
    size: '1.1 MB',
    updatedAt: '2026-08-03',
    note: '北美 UPC 扫描件',
  },
  {
    id: 'd4',
    productId: 'p3',
    name: 'Thermostatic Shower Spec Sheet.pdf',
    type: 'PDF',
    size: '920 KB',
    updatedAt: '2026-10-01',
    note: '恒温阀参数与安装示意',
  },
  {
    id: 'd5',
    productId: 'p3',
    name: 'ES Manual + Packaging Artwork.zip',
    type: '包装稿',
    size: '12.4 MB',
    updatedAt: '2026-10-18',
    note: '西语说明书与彩盒稿',
  },
  {
    id: 'd6',
    productId: 'p3',
    name: 'CE Declaration.pdf',
    type: '认证文件',
    size: '640 KB',
    updatedAt: '2026-07-22',
    note: 'CE 符合性声明',
  },
  {
    id: 'd7',
    productId: 'p4',
    name: 'PJ-Kettle-1.8L Spec & Plug Options.pdf',
    type: '规格表',
    size: '540 KB',
    updatedAt: '2026-09-15',
    note: '德规插头与 CE 装箱说明',
    content:
      'PJ-Kettle-1.8L stainless kettle. German Schuko plug available. CE documents can be packed in each carton. FOB Jiangmen. Lead time about 25 days after deposit. Voltage 220-240V.',
  },
  {
    id: 'd8',
    productId: 'p4',
    name: 'CE + GS Certificate Pack.pdf',
    type: '认证文件',
    size: '2.0 MB',
    updatedAt: '2026-06-30',
    note: '欧盟零售必备证书',
    content: 'CE and GS certificate scans for PJ-Kettle-1.8L EU retail channel. Provide on request with shipment.',
  },
  {
    id: 'd9',
    productId: 'p5',
    name: 'Shower Valve FAQ.md',
    type: 'FAQ',
    size: '18 KB',
    updatedAt: '2026-10-05',
    note: '交期/MOQ/OEM 口径',
  },
]

export const customers: Customer[] = [
  {
    id: 'c1',
    company: 'NordHaus Trading GmbH',
    country: '德国',
    contact: 'Hans Mueller',
    email: 'hans@nordhaus-demo.de',
    tags: ['老客户', '价格敏感', '欧盟零售'],
    notes: '关心 CE 与德规插头；曾比价越南工厂。样品已寄出。',
    quotes: [
      {
        id: 'q1',
        date: '2026-08-14',
        productSku: 'PJ-Kettle-1.8L',
        qty: 500,
        unitPriceUsd: 12.8,
        incoterm: 'FOB Jiangmen',
        result: '样品阶段，未下单',
      },
      {
        id: 'q2',
        date: '2026-03-02',
        productSku: 'JT013850P11',
        qty: 1000,
        unitPriceUsd: 9.6,
        incoterm: 'FOB Jiangmen',
        result: '未成交',
      },
    ],
    purchases: [
      {
        id: 'pu1',
        date: '2025-11-20',
        productSku: 'JT018431P11',
        qty: 600,
        amountUsd: 7800,
        note: '首单面盆龙头，付款准时',
      },
    ],
    communications: [
      {
        id: 'cm1',
        date: '2026-10-28',
        channel: 'Email',
        summary: '确认样品已收；询问德规插头与 800 台报价',
      },
      {
        id: 'cm2',
        date: '2026-09-12',
        channel: 'WhatsApp',
        summary: '询问 CE 装箱能否随货',
      },
      {
        id: 'cm3',
        date: '2026-08-14',
        channel: 'Email',
        summary: '发出 USD 12.8 / MOQ 500 报价',
      },
    ],
  },
  {
    id: 'c2',
    company: 'CasaAqua Bathroom SL',
    country: '西班牙',
    contact: 'Carlos Ruiz',
    email: 'carlos@casaagua-demo.es',
    tags: ['新客', '要西语资料', 'OEM 意向'],
    notes: '首次询盘；要西语说明书与包装图；后续可能做中性包装贴牌。',
    quotes: [],
    purchases: [],
    communications: [
      {
        id: 'cm4',
        date: '2026-11-06',
        channel: 'Email',
        summary: '首询恒温花洒：样品、MOQ、西语资料',
      },
    ],
  },
  {
    id: 'c3',
    company: 'Mekong Home Co., Ltd',
    country: '越南',
    contact: 'An Nguyen',
    email: 'an@mekonghome-demo.vn',
    tags: ['老客户', '复购', '账期友好'],
    notes: '历史合作稳定；可给 Net30；主要补货淋浴阀与配件。',
    quotes: [
      {
        id: 'q3',
        date: '2026-05-18',
        productSku: 'JT013850P11',
        qty: 2000,
        unitPriceUsd: 8.9,
        incoterm: 'FOB Jiangmen',
        result: '已成交',
      },
    ],
    purchases: [
      {
        id: 'pu2',
        date: '2026-06-02',
        productSku: 'JT013850P11',
        qty: 2000,
        amountUsd: 17800,
        note: 'T/T 30% + 70% BL copy',
      },
      {
        id: 'pu3',
        date: '2025-09-10',
        productSku: 'JT016170P11',
        qty: 800,
        amountUsd: 11200,
        note: '展会后首单',
      },
    ],
    communications: [
      {
        id: 'cm5',
        date: '2026-11-04',
        channel: 'WhatsApp',
        summary: '询问能否按上次价格补货 1500 套',
      },
      {
        id: 'cm6',
        date: '2026-05-20',
        channel: 'Email',
        summary: '确认 PI 与交期 22 天',
      },
    ],
  },
  {
    id: 'c4',
    company: 'BlueHarbor Imports',
    country: '美国',
    contact: 'Lisa Chen',
    email: 'lisa@blueharbor-demo.com',
    tags: ['新客', '酒店项目', 'UPC'],
    notes: '国际站来询；美国 hospitality 项目；需 UPC 与 Chrome 面盆龙头。',
    quotes: [],
    purchases: [],
    communications: [
      {
        id: 'cm7',
        date: '2026-11-03',
        channel: '展会',
        summary: '国际站询 JT018431P11 · 400 sets · USA hospitality',
      },
    ],
  },
]


export const faqs: FaqItem[] = [
  {
    id: 'f1',
    q: '能否提供德规插头与 CE 文件随箱？',
    aZh: '可以。热水壶等小家电可配置 Schuko 插头，并在纸箱内附 CE 文件。',
    aEn: 'Yes. We can supply German (Schuko) plug and include CE documents in each carton.',
    tags: ['CE', '德规', '插头', 'PJ-Kettle-1.8L'],
  },
  {
    id: 'f2',
    q: '有西语说明书和包装图吗？',
    aZh: '恒温花洒可提供西语说明书与包装稿；贴牌中性包装需确认刀版周期。',
    aEn: 'Spanish manual and packaging artwork are available for the thermostatic shower set. Neutral private-label packing needs artwork lead-time confirmation.',
    tags: ['西语', '包装', 'PJ-SH-Thermostatic'],
  },
  {
    id: 'f3',
    q: 'MOQ 与港口？',
    aZh: '标准件多款公开 MOQ 1 Set；大批量定制另议。近港江门/深圳/香港，常见 FOB。',
    aEn: 'Many standard SKUs show MOQ 1 set; bulk/custom finish by confirmation. Ports: Jiangmen / Shenzhen / Hong Kong. Common term: FOB.',
    tags: ['MOQ', '港口', 'FOB'],
  },
  {
    id: 'f4',
    q: '锁价与账期谁拍板？',
    aZh: 'AI 草稿仅给参考价与话术；锁价、折扣、账期必须业务员/老板审核。',
    aEn: 'Draft prices are references only. Final price, discount and payment terms require human approval.',
    tags: ['报价', '审核', '账期'],
  },
  {
    id: 'f5',
    q: '老客户复购能否沿用上次价格？',
    aZh: '可优先引用历史成交价，但需确认原料与交期变化；仍需人工锁价。',
    aEn: 'We can reference the last awarded price, subject to material/lead-time changes and human confirmation.',
    tags: ['复购', '历史报价'],
  },
]

export const inquiries: Inquiry[] = [
  {
    id: 'inq1',
    receivedAt: '2026-11-08 09:14',
    customerId: 'c1',
    company: 'NordHaus Trading GmbH',
    country: '德国',
    contact: 'Hans Mueller',
    productSku: 'PJ-Kettle-1.8L',
    productName: '不锈钢电热水壶 1.8L',
    qty: 800,
    status: '草稿待审',
    subject: 'PJ-Kettle-1.8L 样品反馈 + 800 台报价',
    channel: 'Email',
    matchedDocIds: ['d7', 'd8'],
    body: `Hi,

This is Hans from NordHaus Trading GmbH (Germany).
We received your sample of PJ-Kettle-1.8L last week.
Please confirm:
1) Can you do German plug + CE docs in the carton?
2) Best FOB Jiangmen price for 800 pcs?
3) Lead time if we place PO this week?

Also we are comparing with a Vietnam supplier — please make your offer competitive.

Thanks,
Hans Mueller`,
    draft: `Dear Hans,

Thank you for the sample feedback on PJ-Kettle-1.8L.

1) German Schuko plug and CE documents in each carton are available.
2) Working draft FOB Jiangmen for 800 pcs is USD 12.60 / pc (reference only — final price needs manager lock before PI).
3) Lead time is about 25 days after deposit confirmation if PO is placed this week.

We understand you are also comparing a Vietnam option. Happy to clarify packing, plug, and document set so you can evaluate total landed cost fairly.

Could you confirm preferred payment terms (T/T deposit vs LC) so we can prepare the PI draft?

Best regards,
Pengjiang Export Desk (Demo)
Jiangmen · China`,
    sources: [
      {
        kind: '客户档案',
        label: 'NordHaus Trading GmbH · Hans Mueller',
        detail: '德国渠道商；样品已寄出；关注德规插头与 CE',
      },
      {
        kind: '产品资料',
        label: 'PJ-Kettle-1.8L · CE + GS',
        detail: '德规插头可配；纸箱可放 CE 资料；交期约 25 天',
        docId: 'd7',
      },
      {
        kind: 'FAQ',
        label: '报价须人审',
        detail: '草稿价仅为参考，锁价与账期须人工确认',
      },
    ],
    qualityGate: {
      score: 78,
      missing: ['客户未明确付款方式 / 账期'],
      risks: ['草稿含参考价：锁价 / 折扣须人工拍板', '客户在比价：回复口径与交期需谨慎'],
      summary: '德规/CE 可支持；参考价已出，账期未确认，比价场景需人审后发出。',
      readyToSend: false,
    },
    reviewNote: '比价中：先确认插头与 CE 装箱，再由经理锁 FOB；勿在未审前承诺低于越南价。',
    followUpIntent: '要报价',
    followUpAction: '确认德规插头与 CE 纸箱印刷，并请经理锁 FOB',
    nextFollowUpAt: '2026-11-09 17:00',
  },
  {
    id: 'inq2',
    receivedAt: '2026-11-06 16:40',
    customerId: 'c2',
    company: 'CasaAqua Bathroom SL',
    country: '西班牙',
    contact: 'Carlos Ruiz',
    productSku: 'PJ-SH-Thermostatic',
    productName: '恒温花洒套装',
    qty: 800,
    status: '草稿待审',
    subject: '恒温花洒 · 样品与西语资料',
    channel: 'Email',
    matchedDocIds: ['d4', 'd5', 'd6'],
    body: `Hello,

We are CasaAqua Bathroom SL from Spain.
Interested in your thermostatic shower set PJ-SH-Thermostatic.
Need:
- Spanish manual + packaging artwork
- MOQ and FOB price
- Sample cost and shipping to Valencia
- Can you do neutral packing for our brand later?

Please reply in English.
Carlos Ruiz`,
    draft: `Dear Carlos,

Thank you for your interest in PJ-SH-Thermostatic.

- Spanish manual and packaging artwork are available; we can send the latest files with the sample pack.
- MOQ is 200 sets. For 800 sets FOB Jiangmen, working draft is USD 22.00 / set (reference — final price needs manager approval).
- Sample: 1 set with freight estimate to Valencia can be quoted after you confirm the receiving address.
- Neutral / private-label packing is supported; artwork lead time is about 7–10 days after files are confirmed.

Please confirm target market finish preference and whether you need CE carton docs with the sample.

Best regards,
Pengjiang Export Desk (Demo)
Jiangmen · China`,
    sources: [
      {
        kind: '客户档案',
        label: 'CasaAqua Bathroom SL · Carlos Ruiz',
        detail: '西班牙卫浴渠道；关注西语说明书与中性包装',
      },
      {
        kind: '产品资料',
        label: 'PJ-SH-Thermostatic',
        detail: '西语手册/包装稿可用；MOQ 200；历史参考 USD 22.0 @ 800',
        docId: 'd4',
      },
      {
        kind: 'FAQ',
        label: '中性包装',
        detail: 'Private label 可做，需确认稿件交期',
      },
    ],
    qualityGate: {
      score: 82,
      missing: ['客户未明确付款方式 / 账期'],
      risks: ['草稿含参考价：锁价 / 折扣须人工拍板'],
      summary: '西语资料与中性包装可交付；样品运费与账期仍需确认。',
      readyToSend: false,
    },
    reviewNote: '先发西语资料+样品方案，FOB 锁价等样品反馈后再定。',
    followUpIntent: '要样品',
    followUpAction: '确认 Valencia 收件地址并报价样品运费',
    nextFollowUpAt: '2026-11-08 12:00',
  },
  {
    id: 'inq3',
    receivedAt: '2026-11-04 11:05',
    customerId: 'c3',
    company: 'Mekong Home Co., Ltd',
    country: '越南',
    contact: 'An Nguyen',
    productSku: 'JT013850P11',
    productName: '双控淋浴混水阀',
    qty: 1500,
    status: '跟进中',
    subject: '复购 JT013850P11 · 1500 sets',
    channel: 'WhatsApp',
    matchedDocIds: ['d9'],
    body: `Hi team,

This is An from Mekong Home.
Can you supply another 1,500 sets of JT013850P11?
Prefer same FOB price as last order (USD 8.9) if possible.
Need ETA and whether Net30 still available.

Thanks,
An Nguyen`,
    draft: `Dear An,

Thanks for coming back for a reorder of JT013850P11.

For 1,500 sets FOB Jiangmen, we can work on the previous unit price of USD 8.90 as a starting point, subject to current brass cost confirmation this week.
Lead time is about 22 days after deposit / PO confirmation.
Net30 can remain available for Mekong Home based on your payment record — final terms still need our manager approval on the PI.

Shall I prepare a formal PI for your review?

Best regards,
Pengjiang Export Desk (Demo)
Jiangmen · China`,
    sources: [
      {
        kind: '客户档案',
        label: 'Mekong Home · An Nguyen',
        detail: '老客户复购；历史付款良好；备注可给 Net30',
      },
      {
        kind: '历史报价',
        label: '2026-05-18 · USD 8.9 / 2000 sets',
        detail: '上次成交价可作为本次参考起点',
      },
      {
        kind: '产品资料',
        label: 'JT013850P11',
        detail: '交期约 22 天 · MOQ 1 Set · UPC/ISO',
      },
      {
        kind: 'FAQ',
        label: '老客户复购价格',
        detail: '可引用历史价，但仍需人工锁价与账期确认',
      },
    ],
    qualityGate: {
      score: 84,
      missing: [],
      risks: ['草稿含参考价：锁价 / 折扣须人工拍板', '草稿涉及账期或付款条款：须业务确认'],
      summary: '复购路径清晰；沿用历史价与 Net30 均需经理在 PI 上确认。',
      readyToSend: false,
    },
    reviewNote: '建议锁价前先核本周黄铜成本；Net30 维持需老板点头。',
    followUpIntent: '已下单意向',
    followUpAction: '核黄铜成本后出正式 PI，并确认 Net30',
    nextFollowUpAt: '2026-11-07 10:00',
    lastCustomerReplyAt: '2026-11-05 09:20',
    lastCustomerReply: 'OK please check if USD 8.9 and Net30 still OK, we can PO this week.',
  },
  {
    id: 'inq4',
    receivedAt: '2026-11-03 14:22',
    customerId: 'c4',
    company: 'BlueHarbor Imports',
    country: '美国',
    contact: 'Lisa Chen',
    productSku: 'JT018431P11',
    productName: '壁挂双把面盆龙头',
    qty: 400,
    status: '资料匹配',
    subject: 'Wall mounted basin mixer inquiry',
    channel: '国际站',
    matchedDocIds: ['d1', 'd2', 'd3'],
    body: `Hello,

Looking for dual handle wall mounted basin mixer similar to JT018431P11.
Need UPC, chrome finish, MOQ and FOB price for 400 sets.
Target market: USA hospitality projects.

Regards,
Lisa Chen
BlueHarbor Imports`,
    draft: `Dear Lisa,

Thank you for your inquiry on JT018431P11 (dual handle wall mounted basin mixer).

- Finish: Chrome · Certifications: UPC / ISO available
- MOQ: 1 set; for 400 sets FOB Jiangmen, working draft is available after manager review (public list is “ask for quote”)
- Lead time: about 25 days after deposit
- Target market USA hospitality: we can share UPC paperwork and carton marking notes with the quotation pack

Please confirm preferred payment terms and whether you need OEM logo on the faceplate.

Best regards,
Pengjiang Export Desk (Demo)
Jiangmen · China`,
    sources: [
      {
        kind: '客户档案',
        label: 'BlueHarbor Imports · Lisa Chen',
        detail: '美国酒店项目采购；已建档匹配国际站来询',
      },
      {
        kind: '产品资料',
        label: 'JT018431P11',
        detail: 'UPC · Chrome · 交期约 25 天 · MOQ 1 Set',
        docId: 'd1',
      },
      {
        kind: 'FAQ',
        label: '报价须人审',
        detail: '公开价为询价提示，正式 FOB 须人工锁价',
      },
    ],
    qualityGate: {
      score: 80,
      missing: ['客户未明确付款方式 / 账期'],
      risks: ['草稿含参考价：锁价 / 折扣须人工拍板', '新客：勿承诺账期或大额折扣'],
      summary: 'SKU/认证已匹配；正式单价与付款条款待人审。',
      readyToSend: false,
    },
    reviewNote: '新客：先发 UPC 与规格包，FOB 由经理锁价后再出 PI。',
    followUpIntent: '要报价',
    followUpAction: '发送 UPC/规格资料并请经理给出 400 sets FOB',
    nextFollowUpAt: '2026-11-06 15:00',
  },
]

/** Payathon Demo 预置跟进（与宿主 enrichDemoSeed 同源） */

export const demoFollowUps: FollowUpTask[] = [
  {
    id: 'fu-demo-inq1',
    inquiryId: 'inq1',
    company: 'NordHaus Trading GmbH',
    dueAt: '2026-11-09 17:00',
    intent: '要报价',
    action: '确认德规插头与 CE 纸箱印刷，并请经理锁 FOB',
    done: false,
    createdAt: '2026-11-08 10:00',
  },
  {
    id: 'fu-demo-inq2',
    inquiryId: 'inq2',
    company: 'CasaAqua Bathroom SL',
    dueAt: '2026-11-08 12:00',
    intent: '要样品',
    action: '确认 Valencia 收件地址并报价样品运费',
    done: false,
    createdAt: '2026-11-06 17:10',
  },
  {
    id: 'fu-demo-inq3',
    inquiryId: 'inq3',
    company: 'Mekong Home Co., Ltd',
    dueAt: '2026-11-07 10:00',
    intent: '已下单意向',
    action: '核黄铜成本后出正式 PI，并确认 Net30',
    done: false,
    createdAt: '2026-11-05 09:30',
  },
]
