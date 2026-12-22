// أيقونات خطية بسيطة — زخرفية (aria-hidden) ما لم يُعطَ label
type P = { size?: number; label?: string }
const svg = (d: React.ReactNode, { size = 18, label }: P, sw = 2) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
    {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>{d}</svg>
)

export const Check = (p: P) => svg(<path d="M5 12.5l4.5 4.5L19 7.5" />, p, 2.4)
export const Arrow = (p: P & { rtl?: boolean }) => svg(<path d={p.rtl ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />, p, 2.2)
/** سهم «يفتح خارج الموقع» */
export const ArrowOut = (p: P) => svg(<path d="M8 16L16 8M9 8h7v7" />, p, 2.2)
export const Phone =(p: P) => svg(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />, p)
export const Mail = (p: P) => svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>, p)
export const Pin = (p: P) => svg(<><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>, p)
export const Whatsapp = (p: P) => svg(<><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" /><path d="M9 9.5c.3 2 2.2 4.3 4.7 5 .7.2 1.6-.3 1.8-1l-1.6-.9-.8.8c-1-.4-2-1.4-2.5-2.5l.8-.8-.9-1.6c-.7.2-1.6.4-1.5 1z" /></>, p, 1.6)
export const Facebook = (p: P) => svg(<path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.6c0-.4.2-.6.5-.6z" />, p, 1.7)
export const Instagram = (p: P) => svg(<><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" /></>, p, 1.8)
export const Linkedin = (p: P) => svg(<><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2 2 0 0 1 4 0v3" /></>, p, 1.8)
export const Youtube = (p: P) => svg(<><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10.5 9.5v5l4-2.5z" /></>, p, 1.8)
export const Globe = (p: P) => svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>, p, 1.7)
export const Cloud = (p: P) => svg(<path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.5 4.5 0 0 0 7 18z" />, p, 1.7)
export const Branches = (p: P) => svg(<><rect x="9" y="3" width="6" height="5" rx="1.2" /><rect x="3" y="16" width="6" height="5" rx="1.2" /><rect x="15" y="16" width="6" height="5" rx="1.2" /><path d="M12 8v4M6 16v-2h12v2" /></>, p, 1.7)
export const Shield = (p: P) => svg(<><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></>, p, 1.7)
export const Ledger = (p: P) => svg(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h8M8 15h5" /></>, p, 1.7)
export const Box = (p: P) => svg(<><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>, p, 1.7)
export const Cart = (p: P) => svg(<><path d="M3 4h2.5l2.2 11h10.6l2-8H6.4" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></>, p, 1.7)
export const Truck = (p: P) => svg(<><path d="M3 6h11v10H3zM14 9.5h4l3 3.5v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>, p, 1.7)
export const Cheque = (p: P) => svg(<><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 14.5c1.5-2 2.5-2 3 0s1.5 2 3 0M15 10.5h3M15 14h3" /></>, p, 1.7)
export const Chart = (p: P) => svg(<><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>, p, 1.8)
export const Register = (p: P) => svg(<><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M7 10V5h10v5M8 14h2M14 14h2M8 17h8" /></>, p, 1.7)
export const Dish = (p: P) => svg(<><path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 8V6M10 6h4" /><path d="M2.5 20h19" /></>, p, 1.7)
export const Cross = (p: P) => svg(<><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M12 8v8M8 12h8" /></>, p, 1.8)
export const Fuel = (p: P) => svg(<><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3.5 21h13M5 10h10" /><path d="M15 8l3 2.5V17a1.5 1.5 0 0 0 3 0V9l-2.5-2.5" /></>, p, 1.7)
export const Building = (p: P) => svg(<><path d="M3 21h18M5 21V10l7-5 7 5v11" /><path d="M9 21v-5h6v5M9 11.5h.01M15 11.5h.01" /></>, p, 1.7)
export const Frame = (p: P) => svg(<><rect x="4" y="3" width="16" height="18" rx="1" /><rect x="7.5" y="6.5" width="9" height="11" /><path d="M4 3l3.5 3.5M20 3l-3.5 3.5M4 21l3.5-3.5M20 21l-3.5-3.5" /></>, p, 1.6)
export const People = (p: P) => svg(<><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14.2A5 5 0 0 1 21 19" /></>, p, 1.7)
export const Sun = (p: P) => svg(<><circle cx="12" cy="13" r="4" /><path d="M12 4v2M4.5 13h-2M21.5 13h-2M6.3 7.3 5 6M17.7 7.3 19 6M3 20h18" /></>, p, 1.7)
export const Sparkle = (p: P) => svg(<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />, p, 1.6)
export const Search = (p: P) => svg(<><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>, p, 1.8)
export const Bell = (p: P) => svg(<><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>, p, 1.7)
export const Menu = (p: P) => svg(<path d="M4 7h16M4 12h16M4 17h16" />, p, 1.8)
export const Doc = (p: P) => svg(<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>, p, 1.7)
export const Trend = (p: P) => svg(<path d="M3 17l6-6 4 4 8-8M15 7h6v6" />, p, 1.9)
export const Wallet = (p: P) => svg(<><rect x="3" y="6" width="18" height="14" rx="2.5" /><path d="M3 10h18M16 15h2" /></>, p, 1.7)
export const Grid = (p: P) => svg(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>, p, 1.7)

/** أيقونة كل نظام حسب الـ slug (الأنظمة المضافة من لوحة الإدارة تأخذ أيقونة عامة) */
const MODULE_ICONS: Record<string, (p: P) => React.ReactElement> = {
  "noon-erp": Ledger, pos: Register, restaurants: Dish, hospitals: Cross, "fuel-stations": Fuel,
  municipalities: Building, aluminium: Frame, hr: People,
}
export const ModuleIcon = ({ slug, size = 24 }: { slug: string; size?: number }) => (MODULE_ICONS[slug] ?? Grid)({ size })

/** أيقونات قسم «المنصّة» بالترتيب */
export const CAP_ICONS = [Ledger, Box, Cart, Truck, Cheque, Chart]
/** أيقونات «لماذا نحن» بالترتيب */
export const WHY_ICONS = [Globe, Shield, Cloud, Branches]
