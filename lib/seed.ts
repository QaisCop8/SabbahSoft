// المحتوى الأولي — يُزرع مرة واحدة في قاعدة بيانات فارغة، ثم يُعدَّل من لوحة الإدارة.
// بيانات الاتصال فارغة عمداً: تُعبّأ من «الإعدادات» ولا يظهر في الموقع ما بقي فارغاً.

export const SETTING_DEFAULTS: Record<string, string> = {
  accent_color: "#1D5A28",
  // أزرار «عرض تجريبي» تفتح هذا الرابط (نسخة تجريبية من نون ERP)
  demo_url: "https://noonerp.sabbahsoft.com",
  hero_badge_ar: "برمجيات أعمال عربية متكاملة",
  hero_badge_en: "Complete Arabic-first business software",
  hero_title_ar: "أدر شركتك كلها\nمن نظام واحد",
  hero_title_en: "Run your whole business\nfrom one system",
  hero_text_ar: "نون ERP يجمع المحاسبة والمخازن والمبيعات ونقاط البيع والموارد البشرية في منصة سحابية واحدة، مع أنظمة متخصصة للمطاعم والمستشفيات ومحطات المحروقات والبلديات.",
  hero_text_en: "Noon ERP brings accounting, inventory, sales, point of sale and HR into one cloud platform, with dedicated systems for restaurants, hospitals, fuel stations and municipalities.",
  about_ar: "شركة الصبّاح للبرمجة تطوّر أنظمة إدارة الأعمال باللغة العربية.",
  about_en: "Al-Sabbah Software Solutions builds Arabic-first business management software.",
  phone: "",
  whatsapp: "",
  email: "",
  address_ar: "",
  address_en: "",
  facebook: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  logo_media_id: "",
  notify_email: "",
}

export const SEED_PRODUCTS = [
  { slug: "noon-erp", mark: "ن", name_ar: "نون ERP", name_en: "Noon ERP",
    summary_ar: "محاسبة ومخازن ومبيعات ومشتريات وتقارير في نظام سحابي واحد.", summary_en: "Accounting, inventory, sales, purchasing and reports in one cloud system." },
  { slug: "pos", mark: "ك", name_ar: "نقاط البيع", name_en: "Point of Sale",
    summary_ar: "كاشير سريع بعهدة ورديات وخصومات وأجهزة دفع بنكية.", summary_en: "Fast cashier with shift custody, discounts and card terminals." },
  { slug: "restaurants", mark: "م", name_ar: "المطاعم", name_en: "Restaurants",
    summary_ar: "طاولات ونُدُل وشاشة مطبخ وطلب عبر رمز QR.", summary_en: "Tables, waiters, kitchen display and QR ordering." },
  { slug: "hospitals", mark: "ش", name_ar: "المستشفيات", name_en: "Hospitals",
    summary_ar: "تسجيل واستقبال وعيادات ومختبر وأشعة وفوترة التأمين.", summary_en: "Registration, clinics, lab, radiology and insurance billing." },
  { slug: "fuel-stations", mark: "ح", name_ar: "محطات المحروقات", name_en: "Fuel Stations",
    summary_ar: "عدادات وقراءات وكوبونات وترحيل المبيعات تلقائياً.", summary_en: "Pumps, meter readings, coupons and automatic sales posting." },
  { slug: "municipalities", mark: "ب", name_ar: "البلديات", name_en: "Municipalities",
    summary_ar: "اشتراكات ومشتركون وفواتير خدمات وتحصيل.", summary_en: "Subscriptions, subscribers, service bills and collection." },
  { slug: "aluminium", mark: "ل", name_ar: "الألمنيوم", name_en: "Aluminium",
    summary_ar: "مشاريع وعروض أسعار وخطط قص وتصنيع وتركيب.", summary_en: "Projects, quotations, cutting plans, production and installation." },
  { slug: "hr", mark: "ع", name_ar: "الموارد البشرية", name_en: "Human Resources",
    summary_ar: "بصمة ودوام وإجازات ورواتب وقيودها.", summary_en: "Attendance, leaves, payroll and its journal entries." },
]
