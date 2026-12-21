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
    navSolutions: "الأنظمة", navWhy: "لماذا نحن", navNews: "الأخبار", navContact: "تواصل معنا",
    tryDemo: "عرض تجريبي", tryNoon: "جرّب نون ERP الآن", browse: "تصفّح الأنظمة", otherLang: "EN", otherLangLabel: "English",
    perks: ["عربي وإنجليزي", "سحابي أو على خادمك", "إدارة الفروع"],
    win: { menu: ["الرئيسية", "المبيعات", "المشتريات", "المخازن", "الحسابات", "التقارير"], title: "لوحة اليوم", kpis: ["المبيعات", "التحصيل", "الأرباح"], week: "حركة الأسبوع", latest: "آخر الحركات", invoice: "فاتورة مبيعات", receipt: "سند قبض", transfer: "مناقلة مخزنية" },
    sectorsLabel: "نظام واحد لكل هذه القطاعات",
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
    navSolutions: "Solutions", navWhy: "Why us", navNews: "News", navContact: "Contact",
    tryDemo: "Live demo", tryNoon: "Try Noon ERP now", browse: "Browse solutions", otherLang: "ع", otherLangLabel: "العربية",
    perks: ["Arabic & English", "Cloud or on-premises", "Branch management"],
    win: { menu: ["Home", "Sales", "Purchases", "Inventory", "Accounts", "Reports"], title: "Today", kpis: ["Sales", "Collections", "Profit"], week: "This week", latest: "Latest activity", invoice: "Sales invoice", receipt: "Receipt", transfer: "Stock transfer" },
    sectorsLabel: "One system for all these sectors",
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
