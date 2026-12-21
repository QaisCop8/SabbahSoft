import Link from "next/link"
import { fmtDate, pick, type Lang } from "@/lib/i18n"
import { mediaUrl, type News } from "@/lib/content"

const TINTS = ["#DCE3FF", "#E9E4D8", "#D7E6E3"]

export function NewsCard({ n, lang, index }: { n: News; lang: Lang; index: number }) {
  const img = mediaUrl(n.image_id)
  const tag = pick(n, "tag", lang)
  const excerpt = pick(n, "excerpt", lang)
  return (
    <Link href={`/${lang}/news/${n.slug}`} className="news-card">
      <div className="news-img" style={{ background: TINTS[index % TINTS.length] }}>
        {img && <img src={img} alt="" loading="lazy" />}
        {tag && <span className="tag">{tag}</span>}
      </div>
      <div className="news-body">
        <small>{fmtDate(n.published_on, lang)}</small>
        <b>{pick(n, "title", lang)}</b>
        {excerpt && <p>{excerpt}</p>}
      </div>
    </Link>
  )
}
