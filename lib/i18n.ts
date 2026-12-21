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
    requestDemo: "طلب عرض تجريبي", bookDemo: "احجز عرضاً تجريبياً", browse: "تصفّح الأنظمة", otherLang: "EN", otherLangLabel: "English",
    perks: ["عربي وإنجليزي", "سحابي أو على خادمك", "ترحيل من الشامل"],
    dashSales: "المبيعات", dashCollect: "التحصيل", dashProfit: "الأرباح", dashWeek: "حركة الأسبوع", dashInvoice: "فاتورة", dashReceipt: "سند قبض",
    solutionsKicker: "الأنظمة", solutionsTitle: "نظام لكل قطاع، وقاعدة واحدة تجمعها",
    solutionsText: "ابدأ بالوحدة التي تحتاجها اليوم، وأضف غيرها لاحقاً دون نقل بيانات أو تغيير نظام.",
    whyKicker: "لماذا صبّاح سوفت", whyTitle: "مبني لطريقة عمل السوق المحلي",
    whyText: "عملات متعددة وشيكات وفروع وصلاحيات دقيقة، وسندات وتقارير كما يعرفها محاسبك.",
    reasons: [
      { title: "عربي من الأساس", text: "واجهة عربية كاملة مع نسخة إنجليزية، وطباعة سندات بالعربية." },
      { title: "صلاحيات دقيقة", text: "صلاحيات لكل شاشة وحساب ومستودع وفرع، مع سجل لكل تعديل." },
      { title: "سحابي أو محلي", text: "تشغيل على السحابة أو على خادم داخل شركتك مع نسخ احتياطي." },
      { title: "انتقال سهل", text: "ترحيل بياناتك من الشامل وملفات Excel دون إعادة إدخال." },
    ],
    newsKicker: "الأخبار", newsTitle: "آخر التحديثات", allNews: "كل الأخبار", noNews: "لا أخبار منشورة بعد.", back: "رجوع",
    contactTitle: "جرّب النظام على بيانات شركتك", contactText: "اترك بياناتك وسيتواصل معك فريقنا لترتيب عرض تجريبي مجاني.",
    fName: "الاسم", fCompany: "اسم الشركة", fPhone: "الهاتف", fEmail: "البريد الإلكتروني", fProduct: "النظام المطلوب", fMessage: "رسالتك",
    send: "إرسال الطلب", sending: "جارٍ الإرسال...", sent: "شكراً لك، وصل طلبك وسنتواصل معك قريباً.",
    errRequired: "الاسم ورقم الهاتف أو البريد مطلوبان.", errSend: "تعذر إرسال الطلب، حاول مرة أخرى.",
    footerTag: "برمجيات أعمال عربية", rights: "جميع الحقوق محفوظة", learnMore: "اطلب عرضاً لهذا النظام",
  },
  en: {
    navSolutions: "Solutions", navWhy: "Why us", navNews: "News", navContact: "Contact",
    requestDemo: "Request a demo", bookDemo: "Book a demo", browse: "Browse solutions", otherLang: "ع", otherLangLabel: "العربية",
    perks: ["Arabic & English", "Cloud or on-premises", "Migration from Shamel"],
    dashSales: "Sales", dashCollect: "Collections", dashProfit: "Profit", dashWeek: "This week", dashInvoice: "Invoice", dashReceipt: "Receipt",
    solutionsKicker: "Solutions", solutionsTitle: "A system for every sector, one platform behind them",
    solutionsText: "Start with the module you need today and add others later, without moving data or switching systems.",
    whyKicker: "Why SabbahSoft", whyTitle: "Built for how the local market works",
    whyText: "Multiple currencies, cheques, branches and fine-grained permissions, with vouchers and reports your accountant knows.",
    reasons: [
      { title: "Arabic from the ground up", text: "A complete Arabic interface with an English version, and Arabic voucher printing." },
      { title: "Fine-grained permissions", text: "Permissions per screen, account, warehouse and branch, with a log of every change." },
      { title: "Cloud or on-premises", text: "Run in the cloud or on a server inside your company, with backups." },
      { title: "Easy migration", text: "Move your data from Shamel and Excel files without re-entering it." },
    ],
    newsKicker: "News", newsTitle: "Latest updates", allNews: "All news", noNews: "No news published yet.", back: "Back",
    contactTitle: "Try the system on your company's data", contactText: "Leave your details and our team will contact you to arrange a free demo.",
    fName: "Name", fCompany: "Company", fPhone: "Phone", fEmail: "Email", fProduct: "System", fMessage: "Your message",
    send: "Send request", sending: "Sending...", sent: "Thank you, we received your request and will contact you soon.",
    errRequired: "Name and a phone number or email are required.", errSend: "Could not send the request, please try again.",
    footerTag: "Arabic-first business software", rights: "All rights reserved", learnMore: "Request a demo of this system",
  },
} as const

export type Dict = (typeof T)[Lang]

export function fmtDate(value: string | Date, lang: Lang) {
  const date = typeof value === "string" ? new Date(value) : value
  return new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(date)
}

/** نص عادي ⇐ فقرات (سطر فارغ يفصل الفقرات) — لا HTML من لوحة الإدارة */
export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
