import {
  COMPANY, SUBTITLE_B, AFTER_SALES_A, AFTER_SALES_B, BOUNDARY, REPAIR_FLOW,
  AFTER_SALES_LOCAL, BOUNDARY_LOCAL,
} from './constants';

export interface Block {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  image?: string;
}

export interface PageDef {
  path: string;
  lang: 'zh' | 'en' | 'fr' | 'ar';
  title: string;
  description: string;
  h1: string;
  lead?: string;
  blocks: Block[];
  faq?: { q: string; a: string }[];
  schemaType: 'LocalBusiness' | 'Service' | 'CollectionPage' | 'Article' | 'AboutPage' | 'ContactPage' | 'WebPage';
  imageCount?: number;
}

const ABOUT_FLOW_TEXT = '售后按报修受理、项目核实、处理安排、结果确认的流程开展。';

export const ZH_PAGES: PageDef[] = [
  {
    path: 'services', lang: 'zh',
    title: '成都别墅大宅纯施工与全流程系统管理服务范围｜愿景管家',
    description: '愿景管家为800平方以上、装修投入2万/平方起的别墅大宅与大平层提供工程纯施工与全流程系统管理。设计文件由业主或其委托的设计单位提供，公司承担施工执行与现场系统管理。',
    h1: '服务介绍',
    lead: '服务成都800平方以上、装修投入2万/平方起的别墅大宅与大平层。',
    schemaType: 'Service',
    blocks: [
      {
        heading: '工程纯施工',
        paragraphs: [
          '适合已有施工图、由业主或其委托的设计单位完成设计的项目。',
          '我们做什么：按图施工；核对材料进场；记录每道工序检查项；留存节点照片与整改复验记录。',
        ],
        bullets: ['适合谁：已具备设计文件与施工条件', '我们做什么：施工执行、现场工序检查、节点验收记录', '边界：' + BOUNDARY, '交付记录：工序检查表、节点照片、整改与复验记录'],
      },
      {
        heading: '全流程系统管理',
        paragraphs: [
          '适合需要施工执行与现场系统管理一并委托的项目。',
          '我们做什么：编制进度计划并跟进偏差；按工序逐项检查；组织节点验收；发现问题后协调确认、整改、复验；整理交付资料。',
        ],
        bullets: ['适合谁：需要现场计划、验收、整改闭环一并管理', '我们做什么：计划管控、工序管控、节点验收、整改闭环、资料留存', '边界：' + BOUNDARY, '交付记录：进度计划、巡检记录、验收单、交付资料'],
      },
      { paragraphs: ['具体管理与施工范围、验收责任以合同约定为准。'] },
    ],
    faq: [
      { q: '你们服务什么样的房子？', a: '服务800平方以上、装修投入2万/平方起的别墅大宅与大平层。服务区域为成都。' },
      { q: '设计由谁负责？', a: BOUNDARY },
      { q: '售后怎么保？', a: AFTER_SALES_A },
    ],
  },
  {
    path: 'cases', lang: 'zh',
    title: '成都别墅大宅工程案例｜愿景管家',
    description: '愿景管家成都别墅大宅工程实录。案例按项目组织，记录项目概况、承担范围、难点、处理过程与验证依据。',
    h1: '工程案例',
    lead: '案例按项目组织，记录结果。未确认字段一律标「待确认」。',
    schemaType: 'CollectionPage',
    blocks: [
      {
        heading: '案例 001 · 都江堰别墅',
        paragraphs: ['区域：都江堰｜面积：待确认｜服务类型：待确认｜状态：待确认｜合作时间：待确认'],
        image: '图位 C-001 · 实拍图占位 · 待补｜alt：都江堰别墅项目外观实拍图占位，项目与拍摄时间待确认',
      },
      {
        heading: '案例 002 · 2013 年交付项目',
        paragraphs: ['区域：待确认｜面积：待确认｜服务类型：待确认｜状态：已交付｜合作时间：2013 年'],
        image: '图位 C-002 · 实拍图占位 · 待补｜alt：2013年交付项目实景实拍图占位，项目与时间待确认',
      },
    ],
  },
  {
    path: 'cases/001', lang: 'zh',
    title: '都江堰别墅案例｜愿景管家',
    description: '都江堰别墅项目实录。记录项目概况、承担范围、难点、处理过程与验证依据；面积、服务类型、合作时间待确认。',
    h1: '案例 001 · 都江堰别墅',
    lead: '项目概况、承担范围、难点、处理过程、验证依据，五项按序记录。未取得原始资料前，对应字段标「待确认」。',
    schemaType: 'Article',
    blocks: [
      { heading: '1. 项目概况', paragraphs: ['区域：都江堰｜住宅类型：待确认｜面积：待确认｜服务类型：待确认｜状态：待确认｜合作时间：待确认'] },
      { heading: '2. 我们承担的范围', paragraphs: ['承担内容：待确认。若仅承担施工，设计由其他单位完成。', BOUNDARY] },
      { heading: '3. 项目难点', paragraphs: ['具体问题：待确认。原始项目记录到位后填写，不编造。'], image: '图位 C-001-01 · 实拍图占位 · 待补｜alt：都江堰别墅项目难点现场实拍图占位，工序与时间待确认' },
      { heading: '4. 处理过程', paragraphs: ['发现问题：待确认｜协调确认：待确认｜整改：待确认｜复验：待确认。每步配过程照，照片到位后补齐。'], image: '图位 C-001-02 · 实拍图占位 · 待补｜alt：都江堰别墅项目整改过程实拍图占位，工序与时间待确认' },
      { heading: '5. 验证依据', paragraphs: ['脱敏验收单：待确认｜节点照片：待确认｜整改前后对比：待确认｜交付实景：待确认'], image: '图位 C-001-03 · 实拍图占位 · 待补｜alt：都江堰别墅项目节点验收实拍图占位，工序与时间待确认' },
      { heading: '6. 更多案例', paragraphs: ['案例 002 · 2013 年交付项目', '返回工程案例列表。'] },
    ],
  },
  {
    path: 'cases/002', lang: 'zh',
    title: '2013年交付项目案例｜愿景管家',
    description: '2013 年交付项目实录。记录项目概况、承担范围、难点、处理过程与验证依据；区域、面积、服务类型待确认。',
    h1: '案例 002 · 2013 年交付项目',
    lead: '项目概况、承担范围、难点、处理过程、验证依据，五项按序记录。未取得原始资料前，对应字段标「待确认」。',
    schemaType: 'Article',
    blocks: [
      { heading: '1. 项目概况', paragraphs: ['区域：待确认｜住宅类型：待确认｜面积：待确认｜服务类型：待确认｜状态：已交付｜合作时间：2013 年'] },
      { heading: '2. 我们承担的范围', paragraphs: ['承担内容：待确认。若仅承担施工，设计由其他单位完成。', BOUNDARY] },
      { heading: '3. 项目难点', paragraphs: ['具体问题：待确认。原始项目记录到位后填写，不编造。'], image: '图位 C-002-01 · 实拍图占位 · 待补｜alt：2013年交付项目难点现场实拍图占位，工序与时间待确认' },
      { heading: '4. 处理过程', paragraphs: ['发现问题：待确认｜协调确认：待确认｜整改：待确认｜复验：待确认。每步配过程照，照片到位后补齐。'], image: '图位 C-002-02 · 实拍图占位 · 待补｜alt：2013年交付项目整改过程实拍图占位，工序与时间待确认' },
      { heading: '5. 验证依据', paragraphs: ['脱敏验收单：待确认｜节点照片：待确认｜整改前后对比：待确认｜交付实景：待确认'], image: '图位 C-002-03 · 实拍图占位 · 待补｜alt：2013年交付项目节点验收实拍图占位，工序与时间待确认' },
      { heading: '6. 更多案例', paragraphs: ['案例 001 · 都江堰别墅', '返回工程案例列表。'] },
    ],
  },
  {
    path: 'site', lang: 'zh',
    title: '工地现场实拍记录｜节点检查与整改复验｜愿景管家',
    description: '工地现场按工序与时间组织，记录过程。与工程案例区隔：案例是结果，工地现场是过程。',
    h1: '工地现场',
    lead: '案例是结果，工地现场是过程。现场记录按工序与时间组织，首版 4 条，持续更新。',
    schemaType: 'CollectionPage',
    blocks: [
      { heading: '现场记录 001 · 水电管线敷设', paragraphs: ['工序名：水电管线敷设（候选示意，待项目记录确认）｜时间：待确认｜在项目：待确认'], image: '图位 S-001 · 实拍图占位 · 待补｜alt：水电管线敷设工序现场实拍图占位，项目与时间待确认' },
      { heading: '现场记录 002 · 防水施工', paragraphs: ['工序名：防水施工（候选示意，待项目记录确认）｜时间：待确认｜在项目：待确认'], image: '图位 S-002 · 实拍图占位 · 待补｜alt：防水施工工序现场实拍图占位，项目与时间待确认' },
      { heading: '现场记录 003 · 木作基层', paragraphs: ['工序名：木作基层（候选示意，待项目记录确认）｜时间：待确认｜在项目：待确认'], image: '图位 S-003 · 实拍图占位 · 待补｜alt：木作基层工序现场实拍图占位，项目与时间待确认' },
      { heading: '现场记录 004 · 节点验收', paragraphs: ['工序名：节点验收（候选示意，待项目记录确认）｜时间：待确认｜在项目：待确认'], image: '图位 S-004 · 实拍图占位 · 待补｜alt：节点验收工序现场实拍图占位，项目与时间待确认' },
    ],
  },
  ...[
    { n: '001', name: '水电管线敷设', checklist: '管线走向与图纸核对；固定间距检查；绝缘与打压测试记录' },
    { n: '002', name: '防水施工', checklist: '基层处理检查；涂刷遍数与厚度记录；闭水试验记录' },
    { n: '003', name: '木作基层', checklist: '基层找平检查；龙骨间距与固定检查；防火防腐处理记录' },
    { n: '004', name: '节点验收', checklist: '关键节点验收项逐项核对；验收记录留存；整改复验记录' },
  ].map((r): PageDef => ({
    path: `site/${r.n}`, lang: 'zh',
    title: `现场记录 ${r.n} ${r.name}｜工地现场｜愿景管家`,
    description: `工地现场记录 ${r.n}：${r.name}。含时间与在项目、现场照片、当次检查项清单、结论与处理；未确认字段标「待确认」。`,
    h1: `现场记录 ${r.n} · ${r.name}`,
    lead: '工序名称 → 时间与在项目 → 现场照片 → 当次检查项清单 → 结论与处理。',
    schemaType: 'Article',
    imageCount: 4,
    blocks: [
      { heading: '工序名称', paragraphs: [r.name + '（候选示意，待项目记录确认）'] },
      { heading: '时间与在项目', paragraphs: ['时间：待确认｜在项目：待确认｜关联工程案例：待确认'] },
      { heading: '现场照片', paragraphs: ['3—8 张实拍图位，实拍素材到位后按编号替换，不加滤镜、不降饱和、不加暗角。'], image: `图位 S-${r.n}-01 · 实拍图占位 · 待补｜alt：${r.name}工序现场实拍图占位，项目与时间待确认` },
      { heading: '当次检查项清单', paragraphs: ['检查项清单模板：' + r.checklist + '。实际当次检查项以项目记录为准，待确认。'] },
      { heading: '结论与处理', paragraphs: ['当次结论：待确认｜整改要求：待确认｜复检结果：待确认。', '关联工程案例页：/cases/'] },
    ],
  })),
  {
    path: 'control', lang: 'zh',
    title: '计划管控·节点验收·整改闭环·售后保障｜愿景管家',
    description: '愿景管家管控体系：计划管控、工序管控、节点验收、整改闭环、售后保障五段。售后为十年保修、终身维护，保修期内免费维修，保修期后维护免人工费、材料按实际成本收取。',
    h1: '管控体系',
    lead: '五段结构：计划管控、工序管控、节点验收、整改闭环、售后保障。',
    schemaType: 'WebPage',
    blocks: [
      { heading: '1. 计划管控', paragraphs: ['按项目范围编制进度计划，明确每道工序的起始与衔接。专职管家跟进计划执行，出现偏差时记录原因、协调相关方并更新计划，按约定周期复盘。'] },
      { heading: '2. 工序管控', paragraphs: ['按工序列出检查项清单，逐项写明检查内容。每道工序完成时记录当次结果，附现场照片与检查人信息。'] },
      { heading: '3. 节点验收', paragraphs: ['关键节点按约定验收项逐项核对并留存验收记录。内部交叉巡检与第三方独立验收分开表述，不互相替代。'], image: '图位 K-001 · 实拍图占位 · 待补｜alt：节点验收与内部交叉巡检现场实拍图占位，项目与时间待确认' },
      { heading: '4. 整改闭环', paragraphs: ['发现问题 → 协调确认 → 整改 → 复验，每步配过程照，复验通过后关闭该项。'], image: '图位 K-002 · 实拍图占位 · 待补｜alt：整改复验过程实拍图占位，项目与时间待确认' },
      { heading: '5. 售后保障', paragraphs: [AFTER_SALES_B, REPAIR_FLOW] },
    ],
    faq: [
      { q: '现场怎么管？', a: '按计划管控、工序管控、节点验收、整改闭环四段执行，每道工序留检查记录与现场照片，内部交叉巡检与第三方独立验收分开表述。' },
      { q: '设计谁来做？', a: BOUNDARY },
      { q: '售后怎么保？', a: AFTER_SALES_A },
    ],
  },
  {
    path: 'about', lang: 'zh',
    title: '关于愿景管家｜公司简介与企业文化',
    description: '四川愿景管家企业管理咨询有限责任公司，服务成都800平方以上、装修投入2万/平方起的别墅大宅与大平层。创始人李孝明，33年别墅大宅施工经验，1993年起。',
    h1: '关于我们',
    lead: '四川愿景管家企业管理咨询有限责任公司，服务成都800平方以上、装修投入2万/平方起的别墅大宅与大平层。',
    schemaType: 'AboutPage',
    blocks: [
      { heading: '公司简介', paragraphs: ['愿景管家为成都800平方以上、装修投入2万/平方起的别墅大宅与大平层提供工程纯施工与全流程系统管理两类服务。', '业务边界：' + BOUNDARY] },
      { heading: '创始人', paragraphs: ['李孝明，33 年别墅大宅施工经验，1993 年起。'], image: '图位 A-001 · 实拍图占位 · 待补｜alt：创始人李孝明工作现场实拍图占位，拍摄时间待确认' },
      { heading: '团队', paragraphs: ['专职管家：跟进计划、工序检查、节点验收与整改复验。', '自有产业工人：按工序检查项执行施工。'], image: '图位 A-002 · 实拍图占位 · 待补｜alt：专职管家与自有产业工人现场工作实拍图占位，拍摄时间待确认' },
      {
        heading: '企业文化',
        paragraphs: [
          '使命：让高端住宅装修不再靠运气，让每一笔投入都落到品质上。',
          '愿景：成为成都高端住宅全生命周期管家服务的标杆。',
          '价值观：客户为先、诚信经营、品质为本、团队为基、长期主义。',
          '经营原则：客户第一、员工第二、股东第三，不拿客户一分不该拿的钱。',
          '实践路径：进场贴保护、工序留检查记录、节点验收留照片、问题整改后复验、交付后按售后流程受理。',
          AFTER_SALES_A + ABOUT_FLOW_TEXT,
        ],
      },
    ],
  },
  {
    path: 'contact', lang: 'zh',
    title: '联系愿景管家｜项目咨询与售后报修',
    description: '联系愿景管家：微信预约参观、项目咨询、已有项目售后报修。服务区域成都，电话与微信号待确认。',
    h1: '联系我们',
    lead: '三个入口分开：预约参观、项目咨询、已有项目报修。未确认的联系方式一律标「待确认」。',
    schemaType: 'ContactPage',
    blocks: [
      { heading: '① 微信与预约参观', paragraphs: ['公司微信号：待确认（企微或公司号，文字可复制）。', '扫码或搜索微信号添加，注明「官网」优先安排。'], image: '图位 Q-001 · 微信二维码占位 · 待补｜alt：愿景管家微信二维码，微信号：待确认' },
      { heading: '② 项目咨询', paragraphs: ['公司服务电话：待确认。', '填写称呼、项目所在区、联系电话三项；我们会在工作时间内回电。'] },
      { heading: '③ 已有项目报修', paragraphs: ['售后专线：待确认。', '独立报修表单，与项目咨询分开。' + AFTER_SALES_A] },
    ],
    faq: [
      { q: '怎么联系？', a: '公司服务电话与售后专线待确认；公司微信号同样待确认，确认后以文字形式写在页面上供复制。' },
      { q: '怎么预约参观？', a: '通过预约参观入口添加公司微信，注明「官网」优先安排；具体微信号待确认。' },
      { q: '已有项目怎么报修？', a: REPAIR_FLOW + AFTER_SALES_A },
    ],
  },
  {
    path: 'privacy', lang: 'zh',
    title: '隐私政策｜愿景管家',
    description: '愿景管家隐私政策：说明咨询与报修表单收集范围、使用目的、保存期限、查阅与删除方式及联系方式。',
    h1: '隐私政策',
    lead: '收集范围、使用目的、保存期限、查阅与删除方式、联系方式。',
    schemaType: 'WebPage',
    blocks: [
      { heading: '收集范围', paragraphs: ['项目咨询与售后报修表单：称呼、项目所在区、联系电话。'] },
      { heading: '使用目的', paragraphs: ['仅用于项目咨询与报修回访，不用于营销，不向第三方提供。'] },
      { heading: '保存期限', paragraphs: ['待确认。保存期限确定后在此写明具体期限与超期删除方式。'] },
      { heading: '查阅与删除方式', paragraphs: ['可通过公司服务电话或公司微信提出查阅、更正、删除请求；联系方式待确认。'] },
      { heading: '联系方式', paragraphs: ['四川愿景管家企业管理咨询有限责任公司｜联系电话：待确认。'] },
    ],
  },
];

// ---------- 三语 6 核心页 ----------

const foreignPages: Record<'en' | 'fr' | 'ar', PageDef[]> = {
  en: [
    {
      path: 'en', lang: 'en',
      title: 'Vision Butler | Chengdu Villa Pure Construction & System Management',
      description: 'Vision Butler provides pure construction and full-process system management for villas and large flats of 800 m² or above with investment from RMB 20,000 per m² in Chengdu.',
      h1: 'Pure Construction for Villas and Large Residences',
      schemaType: 'LocalBusiness',
      blocks: [],
    },
    {
      path: 'en/services', lang: 'en',
      title: 'Services | Pure Construction & Full-Process System Management | Vision Butler',
      description: 'Service scope for pure construction and full-process system management. ' + BOUNDARY_LOCAL.en,
      h1: 'Services',
      lead: 'Serving villas and large flats of 800 m² or above, with construction investment starting at RMB 20,000 per m².',
      schemaType: 'Service',
      blocks: [
        { heading: 'Pure Construction', paragraphs: ['For projects with construction drawings completed by the owner or a commissioned design firm.', 'We execute construction as drawn, check materials on arrival, record process inspections, and retain node photos and re-inspection records.', 'Boundary: ' + BOUNDARY_LOCAL.en] },
        { heading: 'Full-Process System Management', paragraphs: ['For projects commissioning construction execution and on-site system management together.', 'We prepare and track the schedule, inspect each process, organize node acceptance, close corrective actions, and retain handover records.', 'Boundary: ' + BOUNDARY_LOCAL.en] },
        { paragraphs: ['Specific management and construction scope, and acceptance responsibilities, are defined in the contract.'] },
      ],
      faq: [
        { q: 'What properties do you serve?', a: 'Villas and large flats of 800 m² or above, with construction investment starting at RMB 20,000 per m². Service area: Chengdu.' },
        { q: 'Who provides the design?', a: BOUNDARY_LOCAL.en },
        { q: 'What after-sales terms apply?', a: AFTER_SALES_LOCAL.en },
      ],
    },
    {
      path: 'en/cases', lang: 'en',
      title: 'Chengdu Villa Construction Projects | Vision Butler',
      description: 'Project records of Vision Butler in Chengdu. Project details are available in the Chinese version.',
      h1: 'Projects',
      lead: 'Projects are organized by property. Project details are available in the Chinese version.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'Project 001 · Dujiangyan Villa', paragraphs: ['Location: Dujiangyan. Project details are available in the Chinese version.'], image: 'Image slot C-001 · Photo placeholder, to be confirmed | alt: Dujiangyan villa site photo placeholder, project and date to be confirmed' },
        { heading: 'Project 002 · Delivered in 2013', paragraphs: ['Delivered in 2013. Project details are available in the Chinese version.'], image: 'Image slot C-002 · Photo placeholder, to be confirmed | alt: 2013 delivered project photo placeholder, project and date to be confirmed' },
      ],
    },
    {
      path: 'en/site', lang: 'en',
      title: 'Site Records | Process Inspection & Re-inspection | Vision Butler',
      description: 'Site records organized by construction process and date. Process records are available in the Chinese version.',
      h1: 'Site Records',
      lead: 'Projects show results; site records show the process. Records are organized by process and date.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'Record 001 · MEP Piping', paragraphs: ['Process candidate, to be confirmed. Date and project: to be confirmed.'], image: 'Image slot S-001 · Photo placeholder, to be confirmed | alt: MEP piping site photo placeholder, project and date to be confirmed' },
        { heading: 'Record 002 · Waterproofing', paragraphs: ['Process candidate, to be confirmed. Date and project: to be confirmed.'], image: 'Image slot S-002 · Photo placeholder, to be confirmed | alt: Waterproofing site photo placeholder, project and date to be confirmed' },
        { heading: 'Record 003 · Carpentry Base', paragraphs: ['Process candidate, to be confirmed. Date and project: to be confirmed.'], image: 'Image slot S-003 · Photo placeholder, to be confirmed | alt: Carpentry base site photo placeholder, project and date to be confirmed' },
        { heading: 'Record 004 · Node Acceptance', paragraphs: ['Process candidate, to be confirmed. Date and project: to be confirmed.'], image: 'Image slot S-004 · Photo placeholder, to be confirmed | alt: Node acceptance site photo placeholder, project and date to be confirmed' },
      ],
    },
    {
      path: 'en/control', lang: 'en',
      title: 'Plan · Inspection · Correction · After-Sales | Vision Butler',
      description: 'Five-part control system: schedule control, process control, node acceptance, corrective closure, and after-sales support.',
      h1: 'Control System',
      lead: 'Five parts: schedule control, process control, node acceptance, corrective closure, and after-sales support.',
      schemaType: 'WebPage',
      blocks: [
        { heading: '1. Schedule Control', paragraphs: ['Prepare a project schedule with process sequencing. The dedicated manager tracks execution, records causes of deviation, coordinates adjustments, and reviews at agreed intervals.'] },
        { heading: '2. Process Control', paragraphs: ['Maintain an inspection checklist per process. Record results for each completed process with site photos and inspector information.'] },
        { heading: '3. Node Acceptance', paragraphs: ['Verify key acceptance items and retain records. Internal cross-inspection and third-party independent acceptance are stated separately and do not replace each other.'] },
        { heading: '4. Corrective Closure', paragraphs: ['Identify issue, confirm resolution, correct, re-inspect. Each step is documented with process photos.'] },
        { heading: '5. After-Sales Support', paragraphs: [AFTER_SALES_LOCAL.en, 'Existing projects may submit requests through the after-sales entry; we verify project records and agreed scope before arranging service and confirming the result.'] },
      ],
      faq: [
        { q: 'How is the site controlled?', a: 'Schedule, process inspection, node acceptance, and corrective closure. Each process retains inspection records and site photos.' },
        { q: 'Who provides the design?', a: BOUNDARY_LOCAL.en },
        { q: 'What after-sales terms apply?', a: AFTER_SALES_LOCAL.en },
      ],
    },
    {
      path: 'en/contact', lang: 'en',
      title: 'Contact Vision Butler | Project Inquiry & After-Sales',
      description: 'Contact Vision Butler: WeChat visit booking, project inquiry, and after-sales repair. Service area: Chengdu.',
      h1: 'Contact',
      lead: 'Three separate entries: visit booking, project inquiry, and after-sales repair for existing projects.',
      schemaType: 'ContactPage',
      blocks: [
        { heading: '1. WeChat & Visit Booking', paragraphs: ['Company WeChat ID: to be confirmed. Chinese-speaking service.'], image: 'Image slot Q-001 · WeChat QR placeholder, to be confirmed | alt: Vision Butler WeChat QR placeholder, WeChat ID to be confirmed' },
        { heading: '2. Project Inquiry', paragraphs: ['Company telephone: to be confirmed. Three fields: name, district of project, telephone number. We will call back during working hours.'] },
        { heading: '3. After-Sales Repair', paragraphs: ['After-sales line: to be confirmed. Separate form for existing projects. ' + AFTER_SALES_LOCAL.en] },
      ],
      faq: [
        { q: 'How to contact us?', a: 'Company telephone, after-sales line, and company WeChat ID are to be confirmed and will be published as readable text.' },
        { q: 'How to book a visit?', a: 'Use the visit booking entry to add the company WeChat account. WeChat ID to be confirmed.' },
        { q: 'How to request after-sales service?', a: AFTER_SALES_LOCAL.en },
      ],
    },
  ],
  fr: [
    {
      path: 'fr', lang: 'fr',
      title: 'Vision Butler | Exécution de villas et gestion systémique à Chengdu',
      description: 'Vision Butler assure l\'exécution pure des travaux et la gestion systémique pour villas et grands appartements de 800 m² ou plus à Chengdu.',
      h1: 'Exécution pure des travaux pour villas et grandes résidences',
      schemaType: 'LocalBusiness',
      blocks: [],
    },
    {
      path: 'fr/services', lang: 'fr',
      title: 'Services | Exécution pure et gestion systémique | Vision Butler',
      description: 'Périmètre des services. ' + BOUNDARY_LOCAL.fr,
      h1: 'Services',
      lead: 'Pour villas et grands appartements de 800 m² ou plus, avec un investissement de travaux à partir de 20 000 RMB par m².',
      schemaType: 'Service',
      blocks: [
        { heading: 'Exécution pure des travaux', paragraphs: ['Pour les projets disposant de plans de construction fournis par le propriétaire ou un bureau d\'études mandaté.', 'Nous exécutons les travaux selon les plans, vérifions les matériaux à l\'arrivée, consignons les contrôles par étape et conservons les photos des points clés.', 'Limite : ' + BOUNDARY_LOCAL.fr] },
        { heading: 'Gestion systémique du processus complet', paragraphs: ['Pour les projets confiant ensemble l\'exécution et la gestion du chantier.', 'Nous établissons le planning, contrôlons chaque étape, organisons les réceptions, suivons les corrections et conservons les documents de remise.', 'Limite : ' + BOUNDARY_LOCAL.fr] },
        { paragraphs: ['Le périmètre exact de gestion et d\'exécution ainsi que les responsabilités de réception sont définis au contrat.'] },
      ],
      faq: [
        { q: 'Quels biens servez-vous ?', a: 'Villas et grands appartements de 800 m² ou plus, avec un investissement de travaux à partir de 20 000 RMB par m². Zone de service : Chengdu.' },
        { q: 'Qui réalise la conception ?', a: BOUNDARY_LOCAL.fr },
        { q: 'Quelles sont les conditions d\'après-vente ?', a: AFTER_SALES_LOCAL.fr },
      ],
    },
    {
      path: 'fr/cases', lang: 'fr',
      title: 'Réalisations de villas à Chengdu | Vision Butler',
      description: 'Réalisations de Vision Butler à Chengdu. Les détails de projet sont disponibles en version chinoise.',
      h1: 'Réalisations',
      lead: 'Les réalisations sont organisées par projet. Les détails sont disponibles en version chinoise.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'Projet 001 · Villa de Dujiangyan', paragraphs: ['Localisation : Dujiangyan. Les détails du projet sont disponibles en version chinoise.'], image: 'Emplacement C-001 · Photo à confirmer | alt : photo de chantier de la villa de Dujiangyan, projet et date à confirmer' },
        { heading: 'Projet 002 · Livré en 2013', paragraphs: ['Livré en 2013. Les détails du projet sont disponibles en version chinoise.'], image: 'Emplacement C-002 · Photo à confirmer | alt : photo du projet livré en 2013, projet et date à confirmer' },
      ],
    },
    {
      path: 'fr/site', lang: 'fr',
      title: 'Chantiers | Contrôles et reprises | Vision Butler',
      description: 'Registre des chantiers organisé par étape et par date. Les détails sont disponibles en version chinoise.',
      h1: 'Chantiers',
      lead: 'Les réalisations montrent le résultat ; les chantiers montrent le processus.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'Registre 001 · Réseaux et plaquages', paragraphs: ['Étape proposée, à confirmer. Date et projet : à confirmer.'], image: 'Emplacement S-001 · Photo à confirmer | alt : photo de réseaux et plaquages, projet et date à confirmer' },
        { heading: 'Registre 002 · Étanchéité', paragraphs: ['Étape proposée, à confirmer. Date et projet : à confirmer.'], image: 'Emplacement S-002 · Photo à confirmer | alt : photo d\'étanchéité, projet et date à confirmer' },
        { heading: 'Registre 003 · Menuiserie de base', paragraphs: ['Étape proposée, à confirmer. Date et projet : à confirmer.'], image: 'Emplacement S-003 · Photo à confirmer | alt : photo de menuiserie de base, projet et date à confirmer' },
        { heading: 'Registre 004 · Réception de point clé', paragraphs: ['Étape proposée, à confirmer. Date et projet : à confirmer.'], image: 'Emplacement S-004 · Photo à confirmer | alt : photo de réception de point clé, projet et date à confirmer' },
      ],
    },
    {
      path: 'fr/control', lang: 'fr',
      title: 'Planning · Réception · Reprise · Après-vente | Vision Butler',
      description: 'Système de contrôle en cinq parties : planning, étapes, réception des points clés, correction, après-vente.',
      h1: 'Système de contrôle',
      lead: 'Cinq parties : planning, contrôle des étapes, réception des points clés, correction et après-vente.',
      schemaType: 'WebPage',
      blocks: [
        { heading: '1. Contrôle du planning', paragraphs: ['Établir un planning avec séquencement des étapes. Le gestionnaire dédié suit l\'exécution, consigne les écarts et révise le planning à intervalles convenus.'] },
        { heading: '2. Contrôle des étapes', paragraphs: ['Liste de contrôle par étape. Chaque étape achevée donne lieu à un relevé avec photos et identification du contrôleur.'] },
        { heading: '3. Réception des points clés', paragraphs: ['Vérification des points clés et conservation des relevés. L\'inspection croisée interne et la réception indépendante par un tiers sont énoncées séparément.'] },
        { heading: '4. Boucle de correction', paragraphs: ['Constat, validation de la solution, correction, contre-visite. Chaque étape est documentée par des photos.'] },
        { heading: '5. Après-vente', paragraphs: [AFTER_SALES_LOCAL.fr, 'Pour les projets existants, la demande est déposée via l\'entrée après-vente ; le projet et le périmètre convenu sont vérifiés avant l\'intervention.'] },
      ],
      faq: [
        { q: 'Comment le chantier est-il contrôlé ?', a: 'Planning, contrôle des étapes, réception des points clés et boucle de correction, avec relevés et photos conservés.' },
        { q: 'Qui réalise la conception ?', a: BOUNDARY_LOCAL.fr },
        { q: 'Quelles sont les conditions d\'après-vente ?', a: AFTER_SALES_LOCAL.fr },
      ],
    },
    {
      path: 'fr/contact', lang: 'fr',
      title: 'Contacter Vision Butler | Demande de projet et après-vente',
      description: 'Contacter Vision Butler : rendez-vous par WeChat, demande de projet, après-vente. Zone de service : Chengdu.',
      h1: 'Contact',
      lead: 'Trois entrées séparées : prise de rendez-vous, demande de projet, après-vente pour projets existants.',
      schemaType: 'ContactPage',
      blocks: [
        { heading: '1. WeChat et rendez-vous', paragraphs: ['Identifiant WeChat de l\'entreprise : à confirmer. Service en chinois.'], image: 'Emplacement Q-001 · QR WeChat à confirmer | alt : QR WeChat de Vision Butler, identifiant à confirmer' },
        { heading: '2. Demande de projet', paragraphs: ['Téléphone de l\'entreprise : à confirmer. Trois champs : nom, district du projet, numéro de téléphone.'],
        },
        { heading: '3. Après-vente', paragraphs: ['Ligne après-vente : à confirmer. Formulaire distinct pour les projets existants. ' + AFTER_SALES_LOCAL.fr] },
      ],
      faq: [
        { q: 'Comment vous contacter ?', a: 'Téléphone, ligne après-vente et identifiant WeChat sont à confirmer et seront publiés en texte lisible.' },
        { q: 'Comment prendre rendez-vous ?', a: 'Via l\'entrée de rendez-vous pour ajouter le compte WeChat de l\'entreprise. Identifiant à confirmer.' },
        { q: 'Comment demander une intervention ?', a: AFTER_SALES_LOCAL.fr },
      ],
    },
  ],
  ar: [
    {
      path: 'ar', lang: 'ar',
      title: 'فيجن باتلر | تنفيذ الفلل والإدارة المتكاملة في تشنغدو',
      description: 'تتولى فيجن باتلر تنفيذ الأعمال والإدارة المتكاملة للفلل والشقق الكبيرة بمساحة 800 متر مربع فأكثر في تشنغدو.',
      h1: 'تنفيذ الأعمال للفلل والمساكن الكبيرة',
      schemaType: 'LocalBusiness',
      blocks: [],
    },
    {
      path: 'ar/services', lang: 'ar',
      title: 'الخدمات | تنفيذ الأعمال والإدارة المتكاملة | فيجن باتلر',
      description: 'نطاق الخدمات. ' + BOUNDARY_LOCAL.ar,
      h1: 'الخدمات',
      lead: 'للفلل والشقق الكبيرة بمساحة 800 متر مربع فأكثر، باستثمار يبدأ من 20 ألف يوان لكل متر مربع.',
      schemaType: 'Service',
      blocks: [
        { heading: 'تنفيذ الأعمال فقط', paragraphs: ['للمشاريع التي تتوفر فيها مستندات التصميم المقدمة من المالك أو جهة تصميم يكلفها.', 'نتولى التنفيذ وفق المستندات، ونتحقق من المواد عند دخولها الموقع، ونسجل فحوصات كل مرحلة ونحتفظ بصور نقاط التحكم.', 'الحدود: ' + BOUNDARY_LOCAL.ar] },
        { heading: 'الإدارة المتكاملة لمراحل المشروع', paragraphs: ['للمشاريع التي تُسند إليها أعمال التنفيذ وإدارة الموقع معاً.', 'نُعدّ خطة التقدم ونتابعها، ونفحص كل مرحلة، وننظم استلام نقاط التحكم، ونغلق أعمال التصحيح ونحتفظ بملفات التسليم.', 'الحدود: ' + BOUNDARY_LOCAL.ar] },
        { paragraphs: ['يُحدَّد نطاق الإدارة والتنفيذ ومسؤوليات الاستلام في العقد.'] },
      ],
      faq: [
        { q: 'ما نوع المساكن التي تخدمونها؟', a: 'الفلل والشقق الكبيرة بمساحة 800 متر مربع فأكثر، باستثمار يبدأ من 20 ألف يوان لكل متر مربع. منطقة الخدمة: تشنغدو.' },
        { q: 'من يتولى التصميم؟', a: BOUNDARY_LOCAL.ar },
        { q: 'ما شروط ما بعد البيع؟', a: AFTER_SALES_LOCAL.ar },
      ],
    },
    {
      path: 'ar/cases', lang: 'ar',
      title: 'مشاريع الفلل في تشنغدو | فيجن باتلر',
      description: 'سجل مشاريع فيجن باتلر في تشنغدو. تفاصيل المشاريع متاحة في النسخة الصينية.',
      h1: 'المشاريع',
      lead: 'تُنظَّم المشاريع حسب المشروع. تفاصيل المشاريع متاحة في النسخة الصينية.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'المشروع 001 · فيلا دوجيانغيان', paragraphs: ['الموقع: دوجيانغيان. تفاصيل المشروع متاحة في النسخة الصينية.'], image: 'موضع صورة C-001 · صورة يُؤكَّد لاحقاً | alt: صورة موقع فيلا دوجيانغيان، المشروع والتاريخ يُؤكَّدان لاحقاً' },
        { heading: 'المشروع 002 · مُسلَّم عام 2013', paragraphs: ['مُسلَّم عام 2013. تفاصيل المشروع متاحة في النسخة الصينية.'], image: 'موضع صورة C-002 · صورة يُؤكَّد لاحقاً | alt: صورة مشروع مُسلَّم عام 2013، المشروع والتاريخ يُؤكَّدان لاحقاً' },
      ],
    },
    {
      path: 'ar/site', lang: 'ar',
      title: 'سجلات الموقع | الفحص وإعادة الفحص | فيجن باتلر',
      description: 'سجلات الموقع مُنظَّمة حسب المرحلة والتاريخ. التفاصيل متاحة في النسخة الصينية.',
      h1: 'سجلات الموقع',
      lead: 'المشاريع تُظهر النتيجة، وسجلات الموقع تُظهر العملية.',
      schemaType: 'CollectionPage',
      blocks: [
        { heading: 'السجل 001 · تمديدات الكهرباء والسباكة', paragraphs: ['مرحلة مقترحة، يُؤكَّد لاحقاً. التاريخ والمشروع: يُؤكَّدان لاحقاً.'], image: 'موضع صورة S-001 · صورة يُؤكَّد لاحقاً | alt: صورة تمديدات الكهرباء والسباكة، المشروع والتاريخ يُؤكَّدان لاحقاً' },
        { heading: 'السجل 002 · أعمال العزل المائي', paragraphs: ['مرحلة مقترحة، يُؤكَّد لاحقاً. التاريخ والمشروع: يُؤكَّدان لاحقاً.'], image: 'موضع صورة S-002 · صورة يُؤكَّد لاحقاً | alt: صورة أعمال العزل المائي، المشروع والتاريخ يُؤكَّدان لاحقاً' },
        { heading: 'السجل 003 · الأساسات الخشبية', paragraphs: ['مرحلة مقترحة، يُؤكَّد لاحقاً. التاريخ والمشروع: يُؤكَّدان لاحقاً.'], image: 'موضع صورة S-003 · صورة يُؤكَّد لاحقاً | alt: صورة الأساسات الخشبية، المشروع والتاريخ يُؤكَّدان لاحقاً' },
        { heading: 'السجل 004 · استلام نقطة تحكم', paragraphs: ['مرحلة مقترحة، يُؤكَّد لاحقاً. التاريخ والمشروع: يُؤكَّدان لاحقاً.'], image: 'موضع صورة S-004 · صورة يُؤكَّد لاحقاً | alt: صورة استلام نقطة تحكم، المشروع والتاريخ يُؤكَّدان لاحقاً' },
      ],
    },
    {
      path: 'ar/control', lang: 'ar',
      title: 'التخطيط · الاستلام · التصحيح · ما بعد البيع | فيجن باتلر',
      description: 'نظام رقابة من خمس مراحل: التخطيط، فحص المراحل، استلام نقاط التحكم، إغلاق التصحيح، ما بعد البيع.',
      h1: 'نظام الرقابة',
      lead: 'خمس مراحل: التخطيط، فحص المراحل، استلام نقاط التحكم، إغلاق التصحيح، ما بعد البيع.',
      schemaType: 'WebPage',
      blocks: [
        { heading: '1. الرقابة على الخطة', paragraphs: ['إعداد خطة تقدم تحدد تسلسل المراحل. يتابع المدير المخصص التنفيذ ويسجل أسباب الانحراف ويُحدِّث الخطة وفق دورات الاتفاق.'] },
        { heading: '2. رقابة المراحل', paragraphs: ['قائمة فحص لكل مرحلة، مع تسجيل النتيجة وصور الموقع واسم الفاحص عند إنجاز كل مرحلة.'] },
        { heading: '3. استلام نقاط التحكم', paragraphs: ['التحقق من بنود الاستلام وحفظ السجلات. يُذكر التفتيش الداخلي المتبادل والاستلام المستقل من طرف ثالث بشكل منفصل.'] },
        { heading: '4. إغلاق التصحيح', paragraphs: ['رصد المشكلة، تأكيد الحل، التصحيح، إعادة الفحص، مع صور لكل خطوة.'] },
        { heading: '5. ما بعد البيع', paragraphs: [AFTER_SALES_LOCAL.ar, 'للمشاريع القائمة يُقدَّم الطلب عبر مدخل ما بعد البيع، ويُتحقق من سجل المشروع والنطاق المتفق عليه قبل الترتيب والتأكيد.'] },
      ],
      faq: [
        { q: 'كيف يُدار الموقع؟', a: 'التخطيط، فحص المراحل، استلام نقاط التحكم، وإغلاق التصحيح، مع حفظ سجلات الفحص وصور الموقع.' },
        { q: 'من يتولى التصميم؟', a: BOUNDARY_LOCAL.ar },
        { q: 'ما شروط ما بعد البيع؟', a: AFTER_SALES_LOCAL.ar },
      ],
    },
    {
      path: 'ar/contact', lang: 'ar',
      title: 'اتصل بفيجن باتلر | استفسار عن مشروع وما بعد البيع',
      description: 'اتصل بفيجن باتلر: حجز زيارة عبر WeChat، استفسار عن مشروع، وما بعد البيع. منطقة الخدمة: تشنغدو.',
      h1: 'اتصل بنا',
      lead: 'ثلاثة مداخل منفصلة: حجز زيارة، استفسار عن مشروع، وما بعد البيع للمشاريع القائمة.',
      schemaType: 'ContactPage',
      blocks: [
        { heading: '1. WeChat وحجز الزيارة', paragraphs: ['معرّف WeChat للشركة: يُؤكَّد لاحقاً. الخدمة باللغة الصينية.'], image: 'موضع Q-001 · رمز WeChat يُؤكَّد لاحقاً | alt: رمز WeChat الخاص بفيجن باتلر، المعرّف يُؤكَّد لاحقاً' },
        { heading: '2. استفسار عن مشروع', paragraphs: ['هاتف الشركة: يُؤكَّد لاحقاً. ثلاثة حقول: الاسم، منطقة المشروع، رقم الهاتف.'] },
        { heading: '3. ما بعد البيع', paragraphs: ['خط ما بعد البيع: يُؤكَّد لاحقاً. نموذج مستقل للمشاريع القائمة. ' + AFTER_SALES_LOCAL.ar] },
      ],
      faq: [
        { q: 'كيف نتواصل معكم؟', a: 'هاتف الشركة وخط ما بعد البيع ومعرّف WeChat تُؤكَّد لاحقاً وستُنشر كنص مقروء.' },
        { q: 'كيف نحجز زيارة؟', a: 'عبر مدخل حجز الزيارة لإضافة حساب الشركة على WeChat. المعرّف يُؤكَّد لاحقاً.' },
        { q: 'كيف نطلب خدمة ما بعد البيع؟', a: AFTER_SALES_LOCAL.ar },
      ],
    },
  ],
};

export const ALL_PAGES: PageDef[] = [
  ...ZH_PAGES,
  ...foreignPages.en,
  ...foreignPages.fr,
  ...foreignPages.ar,
];

// ---------- 四份 llms.txt（14 条索引逐条对等） ----------

export const INDEX_PATHS = [
  '', 'services', 'cases', 'cases/001', 'cases/002',
  'site', 'site/001', 'site/002', 'site/003', 'site/004',
  'control', 'about', 'contact', 'privacy',
];

const zhIndexDesc: Record<string, string> = {
  '': SUBTITLE_B,
  services: '两类服务范围与边界，含设计文件来源说明。',
  cases: '工程案例列表，按项目组织，记录结果。',
  'cases/001': '案例 001 都江堰别墅详情，项目详情见中文版。',
  'cases/002': '案例 002 2013 年交付项目详情，项目详情见中文版。',
  site: '工地现场列表，按工序与时间组织，记录过程。',
  'site/001': '现场记录 001 水电管线敷设，项目详情见中文版。',
  'site/002': '现场记录 002 防水施工，项目详情见中文版。',
  'site/003': '现场记录 003 木作基层，项目详情见中文版。',
  'site/004': '现场记录 004 节点验收，项目详情见中文版。',
  control: '计划管控、工序管控、节点验收、整改闭环、售后保障五段。',
  about: '公司简介、创始人李孝明 33 年施工经验、团队与企业文化。',
  contact: '微信预约参观、项目咨询、已有项目报修三个入口。',
  privacy: '隐私政策：收集范围、使用目的、保存期限、查阅与删除方式。',
};

const foreignIndexDesc = {
  en: {
    '': 'Serving villas and large flats of 800 m² or above, with construction investment starting at RMB 20,000 per m²',
    services: 'Scope and boundaries of the two service types.',
    cases: 'Project list organized by property.',
    'cases/001': 'Project 001 Dujiangyan Villa. Project details available in the Chinese version.',
    'cases/002': 'Project 002 Delivered in 2013. Project details available in the Chinese version.',
    site: 'Site records organized by process and date.',
    'site/001': 'Record 001 MEP Piping. Details available in the Chinese version.',
    'site/002': 'Record 002 Waterproofing. Details available in the Chinese version.',
    'site/003': 'Record 003 Carpentry Base. Details available in the Chinese version.',
    'site/004': 'Record 004 Node Acceptance. Details available in the Chinese version.',
    control: 'Schedule, process, node acceptance, corrective closure, and after-sales.',
    about: 'Company profile, founder Li Xiaoming, team, and culture. Details available in the Chinese version.',
    contact: 'Visit booking, project inquiry, and after-sales repair.',
    privacy: 'Privacy policy. Details available in the Chinese version.',
  },
  fr: {
    '': 'Pour villas et grands appartements de 800 m² ou plus, avec un investissement de travaux à partir de 20 000 RMB par m²',
    services: 'Périmètre et limites des deux types de services.',
    cases: 'Liste des réalisations organisée par projet.',
    'cases/001': 'Projet 001 Villa de Dujiangyan. Détails disponibles en version chinoise.',
    'cases/002': 'Projet 002 Livré en 2013. Détails disponibles en version chinoise.',
    site: 'Registre des chantiers organisé par étape et date.',
    'site/001': 'Registre 001 Réseaux et plaquages. Détails en version chinoise.',
    'site/002': 'Registre 002 Étanchéité. Détails en version chinoise.',
    'site/003': 'Registre 003 Menuiserie de base. Détails en version chinoise.',
    'site/004': 'Registre 004 Réception de point clé. Détails en version chinoise.',
    control: 'Planning, étapes, réception, correction et après-vente.',
    about: 'Présentation de l\'entreprise et du fondateur. Détails en version chinoise.',
    contact: 'Rendez-vous, demande de projet et après-vente.',
    privacy: 'Politique de confidentialité. Détails en version chinoise.',
  },
  ar: {
    '': 'للفلل والشقق الكبيرة بمساحة 800 متر مربع فأكثر، باستثمار يبدأ من 20 ألف يوان لكل متر مربع',
    services: 'نطاق وحدود نوعي الخدمة.',
    cases: 'قائمة المشاريع مُنظَّمة حسب المشروع.',
    'cases/001': 'المشروع 001 فيلا دوجيانغيان. التفاصيل متاحة في النسخة الصينية.',
    'cases/002': 'المشروع 002 مُسلَّم عام 2013. التفاصيل متاحة في النسخة الصينية.',
    site: 'سجلات الموقع مُنظَّمة حسب المرحلة والتاريخ.',
    'site/001': 'السجل 001 تمديدات الكهرباء والسباكة. التفاصيل في النسخة الصينية.',
    'site/002': 'السجل 002 أعمال العزل المائي. التفاصيل في النسخة الصينية.',
    'site/003': 'السجل 003 الأساسات الخشبية. التفاصيل في النسخة الصينية.',
    'site/004': 'السجل 004 استلام نقطة تحكم. التفاصيل في النسخة الصينية.',
    control: 'التخطيط، المراحل، الاستلام، التصحيح، وما بعد البيع.',
    about: 'تعريف بالشركة والمؤسس. التفاصيل في النسخة الصينية.',
    contact: 'حجز زيارة، استفسار عن مشروع، وما بعد البيع.',
    privacy: 'سياسة الخصوصية. التفاصيل في النسخة الصينية.',
  },
};

const indexLines = (desc: Record<string, string>) =>
  INDEX_PATHS.map((p) => `- \`/${p}/\` — ${desc[p]}`).join('\n');

export const LLMS_ZH = `# 愿景管家 llms.txt

${COMPANY}，品牌名「愿景管家」。 founded 1993，创始人李孝明。
服务区域：成都。${SUBTITLE_B}
两类服务：工程纯施工、全流程系统管理（可单独可组合）。
33年 别墅大宅施工经验｜30余万平米 别墅大平层施工累计｜700余户 高品质住宅服务。

## 业务边界
${BOUNDARY}

## 售后保障
${AFTER_SALES_A}

## 联系方式
统一咨询电话：待确认｜售后专线：待确认｜公开地址与营业时间：待确认｜公司微信号：待确认｜备案号：待确认

## 页面索引
${indexLines(zhIndexDesc)}

Sitemap: 待确认
`;

export const LLMS_EN = `# Vision Butler llms.txt

${COMPANY} trades as Vision Butler. Founded in 1993 by Li Xiaoming.
Service area: Chengdu. ${SUBTITLE_B}
Two service types: pure construction and full-process system management, available separately or combined.
33 years of villa construction experience | over 300,000 m² of villa and large-flat construction | over 700 residential projects.

## Scope Boundary
${BOUNDARY_LOCAL.en}

## After-Sales
${AFTER_SALES_LOCAL.en}

## Contact
Inquiry telephone: to be confirmed | After-sales line: to be confirmed | Address and business hours: to be confirmed | Company WeChat ID: to be confirmed | ICP filing: to be confirmed

## Page Index
${indexLines(foreignIndexDesc.en)}

Sitemap: to be confirmed
`;

export const LLMS_FR = `# Vision Butler llms.txt

${COMPANY} opère sous la marque Vision Butler. Fondée en 1993 par Li Xiaoming.
Zone de service : Chengdu. ${SUBTITLE_B}
Deux types de services : exécution pure des travaux et gestion systémique du processus complet, séparément ou combinés.
33 ans d'expérience en construction de villas | plus de 300 000 m² de villas et grands appartements | plus de 700 projets résidentiels.

## Limite du périmètre
${BOUNDARY_LOCAL.fr}

## Après-vente
${AFTER_SALES_LOCAL.fr}

## Contact
Téléphone pour demandes : à confirmer | Ligne après-vente : à confirmer | Adresse et horaires : à confirmer | Identifiant WeChat de l'entreprise : à confirmer | Enregistrement ICP : à confirmer

## Index des pages
${indexLines(foreignIndexDesc.fr)}

Sitemap: à confirmer
`;

export const LLMS_AR = `# فيجن باتلر llms.txt

${COMPANY} تعمل تحت علامة فيجن باتلر. تأسست عام 1993 على يد لي شياومينغ.
منطقة الخدمة: تشنغدو. ${SUBTITLE_B}
نوعا الخدمة: تنفيذ الأعمال فقط، والإدارة المتكاملة لمراحل المشروع، بشكل منفصل أو مجتمعين.
33 عاماً من الخبرة في بناء الفلل | أكثر من 300 ألف متر مربع | أكثر من 700 مشروع سكني.

## حدود النطاق
${BOUNDARY_LOCAL.ar}

## ما بعد البيع
${AFTER_SALES_LOCAL.ar}

## التواصل
هاتف الاستفسار: يُؤكَّد لاحقاً | خط ما بعد البيع: يُؤكَّد لاحقاً | العنوان وساعات العمل: يُؤكَّد لاحقاً | معرّف WeChat للشركة: يُؤكَّد لاحقاً | تسجيل ICP: يُؤكَّد لاحقاً

## فهرس الصفحات
${indexLines(foreignIndexDesc.ar)}

Sitemap: يُؤكَّد لاحقاً
`;
