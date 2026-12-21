import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google"
import "../site.css"
import { dirOf, isLang, T, type Lang } from "@/lib/i18n"
import { demoUrl, getSettings, listProducts } from "@/lib/content"
import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"

export const dynamic = "force-dynamic"

const display = Alexandria({ subsets: ["arabic", "latin"], weight: ["500", "600", "700", "800"], display: "swap", variable: "--font-display" })
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-body" })

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const site = process.env.SITE_URL || "https://sabbahsoft.com"
  const s = await getSettings()
  const l = (isLang(lang) ? lang : "ar") as Lang
  return {
    metadataBase: new URL(site),
    title: l === "ar"
      ? { default: "شركة الصبّاح للبرمجة — Al-Sabbah", template: "%s — شركة الصبّاح للبرمجة" }
      : { default: "Al-Sabbah Software Solutions", template: "%s — Al-Sabbah" },
    description: l === "ar" ? s.hero_text_ar : s.hero_text_en,
    alternates: { languages: { ar: "/ar", en: "/en" } },
    icons: { icon: s.logo_media_id ? `/api/media/${s.logo_media_id}` : "/brand/sabbah-mark.png" },
  }
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const [s, products] = await Promise.all([getSettings(), listProducts()])
  const accent = /^#[0-9a-f]{6}$/i.test(s.accent_color) ? s.accent_color : "#1D5A28"
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${display.variable} ${body.variable}`}>
      <body style={{ ["--accent" as string]: accent }}>
        <Header lang={lang} t={T[lang]} logoId={s.logo_media_id} demo={demoUrl(s)} />
        <main>{children}</main>
        <Footer lang={lang} t={T[lang]} s={s} products={products} />
      </body>
    </html>
  )
}
