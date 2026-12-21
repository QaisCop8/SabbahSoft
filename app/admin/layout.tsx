import type { Metadata } from "next"
import { Readex_Pro } from "next/font/google"
import "./admin.css"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title: "لوحة الإدارة — شركة الصبّاح للبرمجة", robots: { index: false, follow: false } }

const font = Readex_Pro({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], display: "swap" })

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={font.className}>{children}</body>
    </html>
  )
}
