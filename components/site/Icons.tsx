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
export const Logo = ({ size = 22 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth={2.4} strokeLinecap="round">
    <path d="M17 6.5c-1.2-1.3-3-2-5-2-3 0-5 1.6-5 3.8 0 5 10 2.6 10 7.6 0 2.3-2.2 3.8-5.2 3.8-2.1 0-4-.8-5.3-2.2" />
  </svg>
)
