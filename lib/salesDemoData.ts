/** 线下获客演示用 · 全部虚构，标注演示数据 */

export type DemoCustomer = {
  id: string;
  company: string;
  country: string;
  contact: string;
  callName: string;
  product: string;
  model: string;
  lastQuote: string;
  moq: string;
  leadDays: string;
  status: string;
  lastTalk: string;
  note: string;
};

export type DemoInquiry = {
  id: string;
  label: string;
  customerId: string;
  subject: string;
  inbound: string;
  analysis: string[];
  reply: string;
  priceHint: string;
};

export const demoCustomers: DemoCustomer[] = [
  {
    id: "hans",
    company: "NordHaus Trading GmbH",
    country: "德国",
    contact: "Hans Mueller",
    callName: "Hans",
    product: "不锈钢电热水壶",
    model: "PJ-Kettle-1.8L",
    lastQuote: "USD 12.8",
    moq: "500",
    leadDays: "25",
    status: "样品已寄待反馈",
    lastTalk: "2026-10-28",
    note: "关心 CE 与德规插头；曾比价越南工厂",
  },
  {
    id: "carlos",
    company: "CasaAqua Bathroom SL",
    country: "西班牙",
    contact: "Carlos Ruiz",
    callName: "Carlos",
    product: "恒温花洒套装",
    model: "PJ-SH-Thermostatic",
    lastQuote: "USD 22.0",
    moq: "800",
    leadDays: "35",
    status: "询盘新客户",
    lastTalk: "2026-11-02",
    note: "首次询盘；要西语说明书与包装图",
  },
  {
    id: "an",
    company: "SEA Moto Parts Co.",
    country: "越南",
    contact: "Nguyen Van An",
    callName: "An",
    product: "摩托车 LED 大灯",
    model: "PJ-MLED-H4",
    lastQuote: "USD 6.2",
    moq: "2000",
    leadDays: "20",
    status: "已成交复购",
    lastTalk: "2026-10-15",
    note: "老客户；黑五备货；T/T 30% 定金",
  },
];

export const demoInquiries: DemoInquiry[] = [
  {
    id: "a",
    label: "德国 Hans · 样品跟进",
    customerId: "hans",
    subject: "PJ-Kettle-1.8L 样品反馈 + 800 台报价",
    inbound: `Hi,

This is Hans from NordHaus Trading GmbH (Germany).
We received your sample of PJ-Kettle-1.8L last week.
Please confirm:
1) Can you do German plug + CE docs in the carton?
2) Best FOB Jiangmen price for 800 pcs?
3) Lead time if we place PO this week?

Also we are comparing with a Vietnam supplier — please make your offer competitive.

Thanks,
Hans Mueller`,
    analysis: [
      "命中老客户 NordHaus · Hans（样品已寄）",
      "产品 PJ-Kettle-1.8L · 历史报价 USD 12.8 / MOQ 500",
      "需求：德规插头 + CE · 数量 800 · 要比价越南",
      "策略：确认认证能力 · 阶梯价略让 · 交期锁 25 天 · 锁价仍待人审",
    ],
    reply: `Dear Hans,

Thank you for the sample feedback — glad it reached you safely.

1) Yes. We can supply German (Schuko) plug and include CE documents in each carton.
2) For 800 pcs FOB Jiangmen, we can offer USD 12.40/pc (better than the previous USD 12.80 @ MOQ 500), based on standard stainless body + German plug + CE pack.
3) If PO is confirmed this week with 30% T/T deposit, lead time is about 25 days after deposit.

We understand you are also comparing Vietnam. Our Jiangmen factory supports stable CE/docs packing and repeatable quality for EU retail. Happy to hold this offer for 7 days.

Please let me know if you need a formal PI.

Best regards,
Pengjiang Smart Home (Demo Factory)
Jiangmen · China`,
    priceHint: "轻量落地参考：¥5,000–15,000 · 询盘知识库 + 自动起草回复",
  },
  {
    id: "b",
    label: "西班牙 Carlos · 新客首询",
    customerId: "carlos",
    subject: "恒温花洒 · 样品与西语资料",
    inbound: `Hello,

We are CasaAqua Bathroom SL from Spain.
Interested in your thermostatic shower set PJ-SH-Thermostatic.
Need:
- Spanish manual + packaging artwork
- MOQ and FOB price
- Sample cost and shipping to Valencia
- Can you do neutral packing for our brand later?

Please reply in English.
Carlos Ruiz`,
    analysis: [
      "新客户 CasaAqua · 西班牙 · 首次询盘",
      "产品 PJ-SH-Thermostatic · 参考价 USD 22 · MOQ 800",
      "要西语说明书/包装 · 样品到 Valencia · 后续中性包装贴牌",
      "策略：给全套条款 · 样品可退 · 不锁特价 · 邀请确认样品型号",
    ],
    reply: `Dear Carlos,

Thank you for contacting us from CasaAqua Bathroom SL.

Product: PJ-SH-Thermostatic (thermostatic shower set)
- MOQ: 800 sets
- Reference FOB Jiangmen: USD 22.0/set (standard pack)
- Spanish manual + packaging artwork: available; please share your logo guidelines if you need branded carton later
- Neutral packing for your brand: yes, supported after artwork confirmation
- Sample: chargeable and deductible from bulk order; freight to Valencia via DHL/FedEx (collect or prepaid). Sample lead time ~5–7 working days after confirmation

Payment for bulk: 30% T/T deposit, 70% before shipment.

I can send a one-page spec sheet and a sample PI draft today. Which finish/color do you prefer for the sample?

Best regards,
Pengjiang Smart Home (Demo Factory)`,
    priceHint: "轻量落地参考：¥5,000–15,000 · 新客询盘标准回复模板",
  },
  {
    id: "c",
    label: "越南 An · 老客复购",
    customerId: "an",
    subject: "PJ-MLED-H4 · 5000 件黑五备货",
    inbound: `Hi,

Need restock PJ-MLED-H4 for Black Friday prep.
Qty: 5000 pcs
Same spec as last order.
Can you ship in 20 days?
Confirm unit price and deposit terms (30% T/T as usual).

Thanks,
Nguyen Van An
SEA Moto Parts Co.`,
    analysis: [
      "老客户 SEA Moto · An · 状态：已成交复购",
      "同款 PJ-MLED-H4 · 历史价 USD 6.2 · 交期能力 20 天",
      "数量 5000 · 黑五备货 · 条款沿用 30% T/T",
      "策略：确认交期可排 · 量大可微降 · 出 PI 待人确认",
    ],
    reply: `Hi An,

Good to hear from you — we can support your Black Friday restock.

- Item: PJ-MLED-H4 (same spec as last order)
- Qty: 5,000 pcs
- Unit price: USD 6.05/pc FOB Jiangmen (volume improvement vs previous USD 6.20)
- Lead time: yes, about 20 days after 30% T/T deposit
- Balance: 70% before shipment (same as usual)

I will prepare PI today. Please confirm shipping mark / carton mark if any change vs last shipment.

Best regards,
Pengjiang Smart Home (Demo Factory)`,
    priceHint: "轻量落地参考：¥8,000–20,000 · 老客复购自动带历史价",
  },
];

export type ListingProduct = {
  id: string;
  nameZh: string;
  model: string;
  params: string;
  bulletsZh: string[];
  titleEn: string;
  bulletsEn: string[];
  descEn: string;
  titleEs: string;
  bulletsEs: string[];
};

export const listingProducts: ListingProduct[] = [
  {
    id: "kettle",
    nameZh: "不锈钢电热水壶 1.8L",
    model: "PJ-Kettle-1.8L",
    params:
      "容量 1.8L · 食品级不锈钢 · 双层防烫 · 自动断电 · 1500W · 英/欧/美规可选 · 净重约 0.95kg · 支持 CE",
    bulletsZh: [
      "1.8L 大容量，适合家庭与办公室",
      "食品级不锈钢内胆，煮水更安心",
      "双层防烫壶身 + 自动断电",
      "多国插头可选，方便出口市场",
      "结构简单，售后配件通用",
    ],
    titleEn:
      "1.8L Stainless Steel Electric Kettle, Dual-Wall Cool Touch, Auto Shut-Off, CE Ready",
    bulletsEn: [
      "1.8L capacity for home & small office use",
      "Food-grade stainless steel inner pot",
      "Cool-touch dual wall + boil-dry/auto shut-off protection",
      "UK/EU/US plug options for export markets",
      "CE documentation pack available for carton insert",
    ],
    descEn:
      "A practical 1.8L export kettle built for OEM/ODM programs. Food-grade stainless interior, dual-wall cool-touch body, and auto shut-off help reduce after-sales risk. Choose plug type by destination market; CE pack can be inserted in carton for EU retail readiness.",
    titleEs:
      "Hervidor eléctrico 1.8L de acero inoxidable, doble pared, apagado automático, listo para CE",
    bulletsEs: [
      "Capacidad 1.8L para hogar y oficina pequeña",
      "Interior de acero inoxidable de grado alimenticio",
      "Doble pared fría al tacto + apagado automático",
      "Enchufe UK/EU/US según mercado de exportación",
      "Documentación CE disponible para incluir en caja",
    ],
  },
  {
    id: "shower",
    nameZh: "恒温花洒套装",
    model: "PJ-SH-Thermostatic",
    params:
      "黄铜阀芯 · ABS 面板 · 恒温混水 · 可中性包装 · 支持西语说明书 · OEM 贴牌",
    bulletsZh: [
      "恒温混水，出水更稳",
      "黄铜阀芯，耐用可出口",
      "支持中性包装与贴牌彩盒",
      "可配西语说明书",
      "适合欧洲零售与工程渠道",
    ],
    titleEn:
      "Thermostatic Shower Set, Brass Cartridge, OEM Neutral Pack, Spanish Manual Ready",
    bulletsEn: [
      "Stable thermostatic mixing for daily comfort",
      "Brass cartridge built for export durability",
      "Neutral packing / branded carton supported",
      "Spanish manual & artwork available",
      "Fit for EU retail and project channels",
    ],
    descEn:
      "Export-oriented thermostatic shower set with brass cartridge and ABS panel options. Supports neutral packing and later brand artwork. Spanish manuals can be supplied for Iberia retail listings.",
    titleEs:
      "Set de ducha termostática, cartucho de latón, packing neutro OEM, manual en español",
    bulletsEs: [
      "Mezcla termostática estable",
      "Cartucho de latón para exportación",
      "Packing neutro o caja con marca",
      "Manual y arte en español disponibles",
      "Ideal para retail y proyectos en Europa",
    ],
  },
  {
    id: "led",
    nameZh: "摩托车 LED 大灯 H4",
    model: "PJ-MLED-H4",
    params: "H4 接口 · 6000K · IP67 · 即插即用 · 适合东南亚/澳新维修渠道",
    bulletsZh: [
      "H4 即插即用，改装配件少",
      "6000K 白光，夜间更清晰",
      "IP67 防水防尘",
      "适合维修渠道批量备货",
      "可提供基础测试说明英文摘要",
    ],
    titleEn: "H4 Motorcycle LED Headlight, 6000K, IP67 Waterproof, Plug & Play",
    bulletsEn: [
      "H4 plug-and-play, minimal retrofit",
      "6000K white light for night visibility",
      "IP67 dust/water resistance",
      "Built for SEA / ANZ repair-channel restock",
      "English compliance summary available on request",
    ],
    descEn:
      "H4 motorcycle LED headlight designed for fast restock programs. 6000K output and IP67 housing help aftermarket sellers reduce install friction and return rate.",
    titleEs:
      "Faro LED H4 para moto, 6000K, impermeable IP67, plug and play",
    bulletsEs: [
      "H4 plug and play, poca modificación",
      "Luz blanca 6000K",
      "Resistencia IP67",
      "Pensado para reposición de aftermarket",
      "Resumen técnico en inglés bajo pedido",
    ],
  },
];
