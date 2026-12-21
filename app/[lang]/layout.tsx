import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Readex_Pro } from "next/font/google"
import "../site.css"
import { dirOf, isLang, T, type Lang } from "@/lib/i18n"
import { getSettings } from "@/lib/content"
import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"

export const dynamic = "force-dynamic"

const font = Readex_Pro({ subsets: ["arabic", "latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" })

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const site = process.env.SITE_URL || "https://sabbahsoft.com"
  const s = await getSettings()
  const l = (isLang(lang) ? lang : "ar") as Lang
  return {
    metadataBase: new URL(site),
    title: { default: l === "ar" ? "صبّاح سوفت — SabbahSoft" : "SabbahSoft", template: `%s — SabbahSoft` },
    description: l === "ar" ? s.hero_text_ar : s.hero_text_en,
    alternates: { languages: { ar: "/ar", en: "/en" } },
    icons: s.logo_media_id ? { icon: `/api/media/${s.logo_media_id}` } : undefined,
  }
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const s = await getSettings()
  const accent = /^#[0-9a-f]{6}$/i.test(s.accent_color) ? s.accent_color : "#2547F4"
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <body className={font.className} style={{ ["--accent" as string]: accent }}>
        <Header lang={lang} t={T[lang]} logoId={s.logo_media_id} />
        <main>{children}</main>
        <Footer lang={lang} t={T[lang]} s={s} />
      </body>
    </html>
  )
}
