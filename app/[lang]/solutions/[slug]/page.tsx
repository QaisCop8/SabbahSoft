import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { paragraphs, pick, T, type Lang } from "@/lib/i18n"
import { demoUrl, getProduct, getSettings, listProducts, mediaUrl } from "@/lib/content"
import { Arrow } from "@/components/site/Icons"
import { DemoButton } from "@/components/site/Header"
import { ContactSection } from "@/components/site/ContactSection"

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const p = await getProduct(slug)
  return p ? { title: pick(p, "name", lang as Lang), description: pick(p, "summary", lang as Lang) } : {}
}

export default async function Solution({ params }: Props) {
  const { lang: raw, slug } = await params
  const lang = raw as Lang
  const t = T[lang]
  const [p, s, products] = await Promise.all([getProduct(slug), getSettings(), listProducts()])
  if (!p) notFound()
  const img = mediaUrl(p.image_id)
  const body = paragraphs(pick(p, "body", lang))
  return (
    <>
      <div className="page-hero" />
      <article className="article">
        <Link href={`/${lang}#solutions`} className="back"><Arrow rtl={lang !== "ar"} size={16} />{t.back}</Link>
        <p className="kicker" style={{ marginTop: 28 }}>{t.solutionsKicker}</p>
        <h1>{pick(p, "name", lang)}</h1>
        <p className="lead" style={{ fontSize: 20 }}>{pick(p, "summary", lang)}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>
          <DemoButton href={demoUrl(s)} label={t.systemDemo} className="btn btn-primary btn-lg" size={18} />
          <Link href="#contact" className="btn btn-outline btn-lg">{t.ask}</Link>
        </div>
        {img && <img className="cover" src={img} alt="" />}
        {body.length > 0 && <div style={{ marginTop: img ? 0 : 36 }}>{body.map((para, i) => <p key={i}>{para}</p>)}</div>}
      </article>
      <ContactSection lang={lang} t={t} s={s} products={products} preset={p.slug} />
    </>
  )
}
