import type { Metadata } from "next"
import { T, type Lang } from "@/lib/i18n"
import { listNews } from "@/lib/content"
import { NewsCard } from "@/components/site/NewsCard"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return { title: T[(await params).lang as Lang]?.newsTitle }
}

export default async function NewsList({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = T[lang]
  const news = await listNews(60)
  return (
    <section className="wrap section" style={{ paddingTop: 72 }}>
      <div className="section-head"><div><p className="kicker">{t.newsKicker}</p><h1 className="h2">{t.newsTitle}</h1></div></div>
      {news.length ? <div className="news-grid">{news.map((n) => <NewsCard key={n.id} n={n} lang={lang} />)}</div>
        : <p className="lead">{t.noNews}</p>}
    </section>
  )
}
