import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { paragraphs, pick, T, type Lang } from "@/lib/i18n"
import { getProduct, getSettings, listProducts, mediaUrl } from "@/lib/content"
import { Arrow } from "@/components/site/Icons"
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
      <article className="article">
        <Link href={`/${lang}#solutions`} className="back"><Arrow rtl={lang !== "ar"} size={16} />{t.back}</Link>
        <p className="kicker" style={{ marginTop: 26 }}>{t.solutionsKicker}</p>
        <h1>{pick(p, "name", lang)}</h1>
        <p className="lead" style={{ fontSize: 19 }}>{pick(p, "summary", lang)}</p>
        {img && <img className="cover" src={img} alt="" />}
        {body.map((para, i) => <p key={i}>{para}</p>)}
        <Link href="#contact" className="btn btn-dark btn-lg" style={{ marginTop: 12 }}>{t.learnMore}<Arrow rtl={lang === "ar"} /></Link>
      </article>
      <ContactSection lang={lang} t={t} s={s} products={products} preset={p.slug} />
    </>
  )
}
