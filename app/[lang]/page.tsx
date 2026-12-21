import Link from "next/link"
import { pick, T, type Lang } from "@/lib/i18n"
import { demoUrl, getSettings, listNews, listProducts, mediaUrl } from "@/lib/content"
import { Arrow, Check } from "@/components/site/Icons"
import { DemoButton } from "@/components/site/Header"
import { ContactSection } from "@/components/site/ContactSection"
import { NewsCard } from "@/components/site/NewsCard"

export const dynamic = "force-dynamic"

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = T[lang]
  const [s, products, news] = await Promise.all([getSettings(), listProducts(), listNews(3)])
  const demo = demoUrl(s)
  const rtl = lang === "ar"
  const bars = [42, 58, 47, 74, 63, 86, 70, 55]
  // العنوان: السطر الأخير بلون الإبراز
  const title = (rtl ? s.hero_title_ar : s.hero_title_en).split("\n")
  const last = title.pop()

  return (
    <>
      <section className="hero" id="top">
        <div className="wrap">
          <p className="pill"><b>SabbahSoft</b>{rtl ? s.hero_badge_ar : s.hero_badge_en}</p>
          <h1>{title.length ? <>{title.join("\n")}{"\n"}</> : null}<span className="mark">{last}</span></h1>
          <p className="hero-text">{rtl ? s.hero_text_ar : s.hero_text_en}</p>
          <div className="hero-cta">
            <DemoButton href={demo} label={t.tryNoon} className="btn btn-ink btn-lg" size={18} />
            <Link href="#solutions" className="btn btn-line btn-lg">{t.browse}</Link>
          </div>
          <div className="perks">{t.perks.map((p) => <span key={p}><Check size={16} />{p}</span>)}</div>

          {/* نافذة المنتج: رسم توضيحي بلا أرقام */}
          <div className="window" aria-hidden="true">
            <div className="win-bar"><i /><i /><i /><span /></div>
            <div className="win-body">
              <div className="win-side">{t.win.menu.map((m, i) => <span key={m} className={i === 0 ? "on" : ""}>{m}</span>)}</div>
              <div className="win-main">
                <div className="win-title">{t.win.title}</div>
                <div className="win-kpis">
                  {t.win.kpis.map((k, i) => <div key={k} className={`kpi${i === 2 ? " hot" : ""}`}>{k}<b style={{ width: `${[68, 52, 60][i]}%` }} /><s /></div>)}
                </div>
                <div className="win-split">
                  <div className="chart">{t.win.week}<div className="bars">{bars.map((h, i) => <i key={i} className={i === 5 ? "hot" : ""} style={{ height: `${h}%` }} />)}</div></div>
                  <div className="feed">{t.win.latest}
                    <div><i /><s /><em className="hot">{t.win.invoice}</em></div>
                    <div><i /><s style={{ maxWidth: 70 }} /><em>{t.win.receipt}</em></div>
                    <div><i /><s style={{ maxWidth: 80 }} /><em>{t.win.transfer}</em></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sectors wrap" aria-label={t.sectorsLabel}>
        <p>{t.sectorsLabel}</p>
        <div>{products.map((p) => <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`}>{pick(p, "name", lang)}</Link>)}</div>
      </section>

      <section id="solutions" className="wrap section">
        <div className="section-head">
          <div><p className="kicker">{t.solutionsKicker}</p><h2 className="h2">{t.solutionsTitle}</h2></div>
          <p className="lead">{t.solutionsText}</p>
        </div>
        <div className="bento">
          {products.map((p, i) => (
            <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`} className={`tile${i === 0 ? " feature" : ""}`}>
              {i === 0 && <span className="badge">{t.featured}</span>}
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span className="icon">{p.image_id ? <img src={mediaUrl(p.image_id)!} alt="" /> : p.mark}</span>
              <h3>{pick(p, "name", lang)}</h3>
              <p>{pick(p, "summary", lang)}</p>
              <span className="go">{t.open}<Arrow rtl={rtl} size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="why" className="soft">
        <div className="wrap section why">
          <div className="why-head"><p className="kicker">{t.whyKicker}</p><h2 className="h2">{t.whyTitle}</h2><p className="lead">{t.whyText}</p></div>
          <div className="why-list">
            {t.reasons.map((r, i) => (
              <div key={r.title} className="why-item"><div className="n">{String(i + 1).padStart(2, "0")}</div><h3>{r.title}</h3><p>{r.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 96 }}>
        <div className="band">
          <div><h2>{t.bandTitle}</h2><p>{t.bandText}</p></div>
          <div className="row">
            <DemoButton href={demo} label={t.tryNoon} className="btn btn-white btn-lg" size={18} />
            <Link href={`/${lang}#contact`} className="btn btn-ghost-dark btn-lg">{t.navContact}</Link>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section id="news" className="wrap section" style={{ paddingBottom: 0 }}>
          <div className="section-head">
            <div><p className="kicker">{t.newsKicker}</p><h2 className="h2">{t.newsTitle}</h2></div>
            <Link href={`/${lang}/news`} className="link-arrow">{t.allNews}<Arrow rtl={rtl} size={16} /></Link>
          </div>
          <div className="news-grid">{news.map((n) => <NewsCard key={n.id} n={n} lang={lang} />)}</div>
        </section>
      )}

      <ContactSection lang={lang} t={t} s={s} products={products} />
    </>
  )
}
