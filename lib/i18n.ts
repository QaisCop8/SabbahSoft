export const LANGS = ["ar", "en"] as const
export type Lang = (typeof LANGS)[number]
export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value)
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr")

/** الحقل حسب اللغة (name_ar / name_en) مع الرجوع للعربي إن كان الإنجليزي فارغاً */
export function pick(row: Record<string, any>, field: string, lang: Lang): string {
  const value = row[`${field}_${lang}`]
  return (value && String(value).trim()) || String(row[`${field}_ar`] ?? "")
}

export const T = {
  ar: {
    navHome: "الرئيسية", navSolutions: "الأنظمة", navWhy: "لماذا نحن", navNews: "الأخبار", navContact: "تواصل معنا",
    tryDemo: "عرض تجريبي", tryNoon: "جرّب نون ERP الآن", browse: "تصفّح الأنظمة", otherLang: "EN", otherLangLabel: "English",
    perks: ["عربي وإنجليزي", "سحابي أو على خادمك", "إدارة الفروع"],
    // نسخة توضيحية من الشاشة الرئيسية في نون ERP (أرقام للعرض فقط)
    mock: {
      company: "شركة الصبّاح للبرمجة", system: "نظام إدارة الموارد", menuSearch: "ابحث في القائمة...", menuLabel: "القائمة",
      menu: [["الرئيسية", ""], ["الملخص الصباحي", ""], ["المساعد الذكي", ""], ["القوائم والتقارير", "23"], ["المحاسبة العامة", "10"], ["الشيكات", "7"], ["الكمبيالات", "13"], ["المستشفيات", "53"], ["إدارة الأصناف", "19"], ["المشتريات", "9"], ["المبيعات", "8"], ["نظام إدارة المطاعم", "14"]],
      apps: "التطبيقات", home: "الرئيسية", search: "ابحث عن شاشة أو تقرير...", branch: "الفرع الرئيسي", user: "المدير", online: "متصل",
      date: "الثلاثاء، 22 كانون الأول 2026", currency: "ILS",
      kpis: [
        { label: "صافي مبيعات الشهر", value: "48,250", note: "عن الفترة نفسها من الشهر الماضي", delta: "+12.4%" },
        { label: "مبيعات اليوم", value: "3,120", note: "46 فاتورة · متوسط الفاتورة 67.8", delta: "+6.1%" },
        { label: "مشتريات الشهر", value: "21,700", note: "14 فاتورة مشتريات", delta: "" },
        { label: "صافي التدفق النقدي", value: "8,430", note: "", delta: "" },
      ],
      cash: [["مقبوضة", "15,900"], ["مدفوعة", "7,470"]],
      chart: "المبيعات والمشتريات", ranges: ["30 يوماً", "12 شهراً"], legend: ["صافي المبيعات", "المشتريات", "المقبوضات"],
      dates: ["23/11", "28/11", "3/12", "8/12", "13/12", "18/12"],
      summary: "ملخص الشهر", sumRows: [["إجمالي المبيعات", "49,870"], ["المرتجعات", "1,620"], ["صافي المبيعات", "48,250"], ["عدد الفواتير", "712"], ["متوسط الفاتورة", "67.77"]],
    },
    sectorsLabel: "حلول جاهزة لقطاعات مختلفة",
    platformKicker: "المنصّة", platformTitle: "كل أقسام شركتك في نظام واحد",
    platformText: "قاعدة بيانات واحدة تربط المحاسبة بالمخازن والمبيعات والمشتريات: كل حركة تُرحَّل تلقائياً إلى حساباتها.",
    caps: [
      { title: "المحاسبة العامة", text: "شجرة حسابات، قيود وسندات، مراكز تكلفة، وعملات متعددة بأسعار صرف يومية." },
      { title: "المخازن والجرد", text: "مستودعات متعددة، وحدات وتعبئات، أرقام تسلسلية وتواريخ صلاحية، وجرد دوري." },
      { title: "المبيعات ونقاط البيع", text: "فواتير وعروض أسعار وطلبيات، كاشير سريع، عروض وخصومات، وحدود ائتمان." },
      { title: "المشتريات والموردين", text: "طلبات شراء وفواتير ومردودات، تكاليف استيراد موزّعة على الأصناف." },
      { title: "الشيكات والبنوك", text: "شيكات واردة وصادرة بحالاتها، تسوية بنكية، وكمبيالات." },
      { title: "التقارير والتحليلات", text: "ميزانية وأرباح وخسائر، كشوف حسابات، ولوحات إحصائية لكل فرع." },
    ],
    noonModules: ["المحاسبة العامة", "المخازن والجرد", "المبيعات والمشتريات", "الشيكات والبنوك", "الفروع والصلاحيات", "التقارير المالية"],
    credit: "نون ERP من تطوير شركة الصبّاح للبرمجة",
    solutionsKicker: "الأنظمة", solutionsTitle: "اختر ما يناسب عملك، وأضف غيره متى شئت",
    solutionsText: "كل الأنظمة تعمل على قاعدة بيانات واحدة: لا نقل بيانات ولا تكرار إدخال بين الأقسام.",
    featured: "الأساس", open: "التفاصيل",
    whyKicker: "لماذا شركة الصبّاح", whyTitle: "مبني لطريقة عمل السوق المحلي",
    whyText: "عملات متعددة وشيكات وفروع وصلاحيات دقيقة، وسندات وتقارير كما يعرفها محاسبك.",
    reasons: [
      { title: "عربي من الأساس", text: "واجهة عربية كاملة مع نسخة إنجليزية، وطباعة سندات بالعربية." },
      { title: "صلاحيات دقيقة", text: "صلاحيات لكل شاشة وحساب ومستودع وفرع، مع سجل لكل تعديل." },
      { title: "سحابي أو محلي", text: "تشغيل على السحابة أو على خادم داخل شركتك مع نسخ احتياطي." },
      { title: "إدارة الفروع", text: "فروع ومستودعات متعددة، مع تقارير لكل فرع أو موحّدة للشركة كلها." },
    ],
    bandTitle: "شاهد نون ERP بنفسك", bandText: "افتح النسخة التجريبية وتنقّل بين الشاشات والتقارير، دون تثبيت أي شيء.",
    newsKicker: "الأخبار", newsTitle: "آخر التحديثات", allNews: "كل الأخبار", noNews: "لا أخبار منشورة بعد.", back: "رجوع",
    contactKicker: "تواصل معنا", contactTitle: "تحدّث مع فريقنا", contactText: "اكتب لنا عن شركتك وما تحتاجه، وسنعود إليك بالتفاصيل والأسعار.",
    fName: "الاسم", fCompany: "اسم الشركة", fPhone: "الهاتف", fEmail: "البريد الإلكتروني", fProduct: "النظام", fMessage: "رسالتك",
    send: "إرسال", sending: "جارٍ الإرسال...", sent: "شكراً لك، وصلت رسالتك وسنتواصل معك قريباً.",
    errRequired: "الاسم ورقم الهاتف أو البريد مطلوبان.", errSend: "تعذر الإرسال، حاول مرة أخرى.",
    footerTag: "برمجيات أعمال عربية", footSystems: "الأنظمة", footLinks: "روابط", footContact: "تواصل", rights: "جميع الحقوق محفوظة",
    systemDemo: "جرّب هذا النظام", ask: "اسأل عن هذا النظام",
  },
  en: {
    navHome: "Home", navSolutions: "Solutions", navWhy: "Why us", navNews: "News", navContact: "Contact",
    tryDemo: "Live demo", tryNoon: "Try Noon ERP now", browse: "Browse solutions", otherLang: "ع", otherLangLabel: "العربية",
    perks: ["Arabic & English", "Cloud or on-premises", "Branch management"],
    mock: {
      company: "Al-Sabbah Software", system: "Resource planning", menuSearch: "Search the menu...", menuLabel: "Menu",
      menu: [["Home", ""], ["Morning briefing", ""], ["AI assistant", ""], ["Lists & reports", "23"], ["General accounting", "10"], ["Cheques", "7"], ["Bills of exchange", "13"], ["Hospitals", "53"], ["Items", "19"], ["Purchases", "9"], ["Sales", "8"], ["Restaurants", "14"]],
      apps: "Apps", home: "Home", search: "Search for a screen or report...", branch: "Main branch", user: "Manager", online: "Online",
      date: "Tuesday, 22 December 2026", currency: "ILS",
      kpis: [
        { label: "Net sales this month", value: "48,250", note: "vs. the same period last month", delta: "+12.4%" },
        { label: "Today's sales", value: "3,120", note: "46 invoices · average 67.8", delta: "+6.1%" },
        { label: "Purchases this month", value: "21,700", note: "14 purchase invoices", delta: "" },
        { label: "Net cash flow", value: "8,430", note: "", delta: "" },
      ],
      cash: [["Received", "15,900"], ["Paid", "7,470"]],
      chart: "Sales & purchases", ranges: ["30 days", "12 months"], legend: ["Net sales", "Purchases", "Receipts"],
      dates: ["23/11", "28/11", "3/12", "8/12", "13/12", "18/12"],
      summary: "Month summary", sumRows: [["Gross sales", "49,870"], ["Returns", "1,620"], ["Net sales", "48,250"], ["Invoices", "712"], ["Average invoice", "67.77"]],
    },
    sectorsLabel: "Ready-made solutions for different sectors",
    platformKicker: "Platform", platformTitle: "Every department of your company in one system",
    platformText: "One database links accounting with inventory, sales and purchasing: every transaction posts to its accounts automatically.",
    caps: [
      { title: "General accounting", text: "Chart of accounts, journals and vouchers, cost centres, and multiple currencies with daily rates." },
      { title: "Inventory & stock counts", text: "Multiple warehouses, units and packs, serial numbers and expiry dates, and periodic counts." },
      { title: "Sales & point of sale", text: "Invoices, quotations and orders, a fast cashier, promotions and discounts, and credit limits." },
      { title: "Purchasing & suppliers", text: "Purchase requests, invoices and returns, with landed costs allocated to items." },
      { title: "Cheques & banks", text: "Incoming and outgoing cheques with their statuses, bank reconciliation, and bills of exchange." },
      { title: "Reports & analytics", text: "Balance sheet and profit & loss, account statements, and statistical dashboards per branch." },
    ],
    noonModules: ["General accounting", "Inventory & counts", "Sales & purchasing", "Cheques & banks", "Branches & permissions", "Financial reports"],
    credit: "Noon ERP is developed by Al-Sabbah Software Solutions",
    solutionsKicker: "Solutions", solutionsTitle: "Pick what fits your business, add more any time",
    solutionsText: "Every system runs on one database: no moving data and no double entry between departments.",
    featured: "The core", open: "Details",
    whyKicker: "Why Al-Sabbah", whyTitle: "Built for how the local market works",
    whyText: "Multiple currencies, cheques, branches and fine-grained permissions, with vouchers and reports your accountant knows.",
    reasons: [
      { title: "Arabic from the ground up", text: "A complete Arabic interface with an English version, and Arabic voucher printing." },
      { title: "Fine-grained permissions", text: "Permissions per screen, account, warehouse and branch, with a log of every change." },
      { title: "Cloud or on-premises", text: "Run in the cloud or on a server inside your company, with backups." },
      { title: "Branch management", text: "Multiple branches and warehouses, with reports per branch or for the whole company." },
    ],
    bandTitle: "See Noon ERP for yourself", bandText: "Open the demo and move through the screens and reports, with nothing to install.",
    newsKicker: "News", newsTitle: "Latest updates", allNews: "All news", noNews: "No news published yet.", back: "Back",
    contactKicker: "Contact", contactTitle: "Talk to our team", contactText: "Tell us about your company and what you need, and we'll get back to you with details and pricing.",
    fName: "Name", fCompany: "Company", fPhone: "Phone", fEmail: "Email", fProduct: "System", fMessage: "Your message",
    send: "Send", sending: "Sending...", sent: "Thank you, we received your message and will contact you soon.",
    errRequired: "Name and a phone number or email are required.", errSend: "Could not send, please try again.",
    footerTag: "Arabic-first business software", footSystems: "Solutions", footLinks: "Links", footContact: "Contact", rights: "All rights reserved",
    systemDemo: "Try this system", ask: "Ask about this system",
  },
} as const

export type Dict = (typeof T)[Lang]

export function fmtDate(value: string | Date, lang: Lang) {
  const date = typeof value === "string" ? new Date(value) : value
  return new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(date)
}

/** نص عادي ⇐ فقرات (سطر فارغ يفصل الفقرات) — لا HTML من لوحة الإدارة */
export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
