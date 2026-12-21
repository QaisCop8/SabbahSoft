import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { fmtDate, paragraphs, pick, T, type Lang } from "@/lib/i18n"
import { getNews, mediaUrl } from "@/lib/content"
import { Arrow } from "@/components/site/Icons"

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const n = await getNews(slug)
  if (!n) return {}
  const img = mediaUrl(n.image_id)
  return { title: pick(n, "title", lang as Lang), description: pick(n, "excerpt", lang as Lang), openGraph: img ? { images: [img] } : undefined }
}

export default async function NewsArticle({ params }: Props) {
  const { lang: raw, slug } = await params
  const lang = raw as Lang
  const n = await getNews(slug)
  if (!n) notFound()
  const img = mediaUrl(n.image_id)
  return (
    <article className="article" style={{ paddingTop: 56 }}>
      <Link href={`/${lang}/news`} className="back"><Arrow rtl={lang !== "ar"} size={16} />{T[lang].back}</Link>
      <p className="kicker" style={{ marginTop: 26 }}>{pick(n, "tag", lang)} · {fmtDate(n.published_on, lang)}</p>
      <h1>{pick(n, "title", lang)}</h1>
      {img && <img className="cover" src={img} alt="" />}
      {paragraphs(pick(n, "body", lang) || pick(n, "excerpt", lang)).map((p, i) => <p key={i}>{p}</p>)}
    </article>
  )
}
