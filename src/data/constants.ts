export const COMPANY = '四川愿景管家企业管理咨询有限责任公司';
export const SUBTITLE_B = '服务800平方以上、装修投入2万/平方起的别墅大宅与大平层';
export const POSITION_TAG = '定位：高端家装系统管理服务标杆品牌';
export const HEADLINE_1 = '高端别墅大宅纯施工';
export const HEADLINE_2 = '全流程系统管理';
export const DATA_ITEMS = [
  { value: '33年', label: '别墅大宅施工经验', href: '/about/', aria: '33年别墅大宅施工经验，查看关于我们' },
  { value: '30余万平米', label: '别墅大平层施工累计', href: '/cases/', aria: '30余万平米别墅大平层施工累计，查看工程案例' },
  { value: '700余户', label: '高品质住宅服务', href: '/site/', aria: '700余户高品质住宅服务，查看工地现场' },
];
export const AFTER_SALES_A =
  '十年保修，终身维护。保修期内免费维修；保修期后维护免人工费，材料按实际成本收取。范围以合同及售后条款为准。';
export const AFTER_SALES_B =
  '自竣工验收合格之日起，提供十年保修、终身维护。保修期内免费维修；保修期后维护免人工费，材料按实际成本收取。具体范围与责任以合同及售后条款为准。';
export const REPAIR_FLOW =
  '已有项目可通过售后报修入口提交申请，受理后核实项目情况与约定范围，再安排处理并确认结果。';
export const ABOUT_FLOW =
  '售后按报修受理、项目核实、处理安排、结果确认的流程开展。';
export const BOUNDARY =
  '设计文件由业主或其委托的设计单位提供；如需，可协助介绍设计单位，是否委托由业主自行决定。公司承担施工执行与现场系统管理。';
export const LOCALBUSINESS_DESC =
  '愿景管家为800平方以上、装修投入2万/平方起的别墅大宅与大平层提供工程纯施工与全流程系统管理两类服务。' +
  BOUNDARY + AFTER_SALES_A;

export const BOTTOM_INFO_LINE =
  '服务区域：成都｜服务对象：800平方以上、装修投入2万/平方起的别墅大宅与大平层｜服务内容：工程纯施工、全流程系统管理（可单独可组合）';

export const NAV_ITEMS = [
  { href: '/services/', zh: '服务介绍', desc: '两类服务范围与边界', en: 'Services', fr: 'Services', ar: 'الخدمات' },
  { href: '/cases/', zh: '工程案例', desc: '已交付项目实录', en: 'Projects', fr: 'Réalisations', ar: 'المشاريع' },
  { href: '/site/', zh: '工地现场', desc: '在建项目过程记录', en: 'Site Records', fr: 'Chantiers', ar: 'سجلات الموقع' },
  { href: '/control/', zh: '管控体系', desc: '计划·验收·整改·售后', en: 'Control System', fr: 'Système de contrôle', ar: 'نظام الرقابة' },
  { href: '/about/', zh: '关于我们', desc: '公司简介与企业文化', en: 'About', fr: 'À propos', ar: 'من نحن' },
  { href: '/contact/', zh: '联系我们', desc: '项目咨询 / 售后报修', en: 'Contact', fr: 'Contact', ar: 'اتصل بنا' },
];

export type Lang = 'zh' | 'en' | 'fr' | 'ar';
export const LANGS: { code: Lang; label: string; href: string; brand: string }[] = [
  { code: 'zh', label: '中文', href: '/', brand: '愿景管家' },
  { code: 'en', label: 'EN', href: '/en/', brand: 'Vision Butler' },
  { code: 'fr', label: 'FR', href: '/fr/', brand: 'Vision Butler' },
  { code: 'ar', label: 'العربية', href: '/ar/', brand: 'فيجن باتلر' },
];

export const I18N = {
  zh: {
    brand: '愿景管家',
    tag: POSITION_TAG,
    h1a: HEADLINE_1,
    h1b: HEADLINE_2,
    subtitle: SUBTITLE_B,
    btn1: '项目咨询',
    btn2: '预约参观',
    menu: '菜单',
    footer: `${COMPANY}｜咨询：待确认｜售后：待确认｜备案号：待确认｜${AFTER_SALES_A}`,
    bottomExtra: `${COMPANY}｜咨询：待确认｜售后：待确认｜备案号：待确认｜${AFTER_SALES_A}`,
  },
  en: {
    brand: 'Vision Butler',
    tag: 'Positioning: Benchmark brand for systematic management of residential construction',
    h1a: 'Pure Construction for Villas and Large Residences',
    h1b: 'Full-Process System Management',
    subtitle: 'Serving villas and large flats of 800 m² or above, with construction investment starting at RMB 20,000 per m²',
    btn1: 'Project Inquiry',
    btn2: 'Schedule a Visit',
    menu: 'Menu',
    footer: `${COMPANY} | Inquiry: to be confirmed | After-sales: to be confirmed | ICP filing: to be confirmed | 10-year warranty, lifetime maintenance. Free repair during the warranty period; after the warranty period, maintenance labor is free and materials are charged at actual cost. Scope subject to contract and after-sales terms.`,
  },
  fr: {
    brand: 'Vision Butler',
    tag: 'Positionnement : marque de référence pour la gestion systémique des travaux résidentiels',
    h1a: 'Exécution pure des travaux pour villas et grandes résidences',
    h1b: 'Gestion systémique du processus complet',
    subtitle: 'Pour villas et grands appartements de 800 m² ou plus, avec un investissement de travaux à partir de 20 000 RMB par m²',
    btn1: 'Demande de projet',
    btn2: 'Prendre rendez-vous',
    menu: 'Menu',
    footer: `${COMPANY} | Demande : à confirmer | Après-vente : à confirmer | Enregistrement ICP : à confirmer | Garantie de 10 ans, entretien à vie. Réparation gratuite pendant la garantie ; après la garantie, la main-d'œuvre est gratuite et les matériaux sont facturés au coût réel. Portée selon le contrat et les conditions d'après-vente.`,
  },
  ar: {
    brand: 'فيجن باتلر',
    tag: 'التوجيه: علامة مرجعية لإدارة أعمال البناء السكني بنظام متكامل',
    h1a: 'تنفيذ الأعمال للفلل والمساكن الكبيرة',
    h1b: 'إدارة متكاملة لمراحل المشروع',
    subtitle: 'للفلل والشقق الكبيرة بمساحة 800 متر مربع فأكثر، باستثمار يبدأ من 20 ألف يوان لكل متر مربع',
    btn1: 'استفسار عن مشروع',
    btn2: 'حجز زيارة',
    menu: 'القائمة',
    footer: `${COMPANY} | الاستفسار: يُؤكَّد لاحقًا | ما بعد البيع: يُؤكَّد لاحقًا | تسجيل ICP: يُؤكَّد لاحقًا | ضمان لمدة عشر سنوات وصيانة مدى الحياة. الإصلاح مجاني خلال فترة الضمان؛ بعد انتهاء الضمان، اليد مجانية والمواد تُحصّل بتكلفتها الفعلية. النطاق وفق العقد وشروط ما بعد البيع.`,
  },
} as const;

export const AFTER_SALES_LOCAL = {
  en: '10-year warranty, lifetime maintenance. Free repair during the warranty period; after the warranty period, maintenance labor is free and materials are charged at actual cost. Scope subject to contract and after-sales terms.',
  fr: "Garantie de 10 ans, entretien à vie. Réparation gratuite pendant la garantie ; après la garantie, la main-d'œuvre est gratuite et les matériaux sont facturés au coût réel. Portée selon le contrat et les conditions d'après-vente.",
  ar: 'ضمان لمدة عشر سنوات وصيانة مدى الحياة. الإصلاح مجاني خلال فترة الضمان؛ بعد انتهاء الضمان، اليد مجانية والمواد تُحصّل بتكلفتها الفعلية. النطاق وفق العقد وشروط ما بعد البيع.',
} as const;

export const BOUNDARY_LOCAL = {
  en: 'Design documents are provided by the owner or a design firm commissioned by the owner. If needed, we can help introduce design firms; the decision to commission is entirely the owner\'s. The company undertakes construction execution and on-site system management.',
  fr: "Les documents de conception sont fournis par le propriétaire ou par un bureau d'études mandaté par celui-ci. Si nécessaire, nous pouvons aider à présenter des bureaux d'études ; la décision de mandater appartient au propriétaire. L'entreprise assure l'exécution des travaux et la gestion système du chantier.",
  ar: 'تُقدَّم مستندات التصميم من قبل المالك أو جهة تصميم يكلفها المالك. ويمكننا عند الحاجة المساعدة في التعريف بجهات تصميم، ويبقى قرار التعاقد بيد المالك وحده. تتولى الشركة تنفيذ الأعمال وإدارة الموقع بنظام متكامل.',
} as const;
