import Link from "next/link"
import { pick, T, type Lang } from "@/lib/i18n"
import { getSettings, listNews, listProducts, mediaUrl } from "@/lib/content"
import { Arrow, Check } from "@/components/site/Icons"
import { ContactSection } from "@/components/site/ContactSection"
import { NewsCard } from "@/components/site/NewsCard"

export const dynamic = "force-dynamic"

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = T[lang]
  const [s, products, news] = await Promise.all([getSettings(), listProducts(), listNews(3)])
  const bars = [45, 62, 50, 78, 66, 88, 72]

  return (
    <>
      <section className="wrap hero" id="top">
        <div className="hero-copy">
          <p className="pill"><span className="dot" />{lang === "ar" ? s.hero_badge_ar : s.hero_badge_en}</p>
          <h1>{lang === "ar" ? s.hero_title_ar : s.hero_title_en}</h1>
          <p className="hero-text">{lang === "ar" ? s.hero_text_ar : s.hero_text_en}</p>
          <div className="row" style={{ marginTop: 34 }}>
            <Link href="#contact" className="btn btn-dark btn-lg">{t.bookDemo}<Arrow rtl={lang === "ar"} /></Link>
            <Link href="#solutions" className="btn btn-outline btn-lg">{t.browse}</Link>
          </div>
          <div className="perks">{t.perks.map((p) => <span key={p}><span className="accent"><Check size={17} /></span>{p}</span>)}</div>
        </div>
        {/* رسم توضيحي للوحة النظام — بلا أرقام */}
        <div className="dash" aria-hidden="true">
          <div className="dash-dots"><i /><i /><i /></div>
          <div className="dash-kpis">
            <div className="dash-tile">{t.dashSales}<b style={{ width: "70%" }} /></div>
            <div className="dash-tile">{t.dashCollect}<b style={{ width: "55%" }} /></div>
            <div className="dash-tile hot">{t.dashProfit}<b style={{ width: "62%" }} /></div>
          </div>
          <div className="dash-chart">{t.dashWeek}<div className="bars">{bars.map((h, i) => <i key={i} className={i === 3 ? "hot" : ""} style={{ height: `${h}%` }} />)}</div></div>
          <div className="dash-line"><i /><s style={{ width: "38%" }} /><span className="grow" /><span className="chip" style={{ background: "#F2A93B", color: "#101828" }}>{t.dashInvoice}</span></div>
          <div className="dash-line"><i /><s style={{ width: "30%" }} /><span className="grow" /><span className="chip" style={{ background: "#3B4659", color: "#fff" }}>{t.dashReceipt}</span></div>
        </div>
      </section>

      <section id="solutions" className="band-white">
        <div className="wrap section">
          <div className="section-head">
            <div><p className="kicker">{t.solutionsKicker}</p><h2 className="h2">{t.solutionsTitle}</h2></div>
            <p className="lead">{t.solutionsText}</p>
          </div>
          <div className="grid">
            {products.map((p) => (
              <Link key={p.id} href={`/${lang}/solutions/${p.slug}`} className="card">
                <span className="card-mark">{p.image_id ? <img src={mediaUrl(p.image_id)!} alt="" /> : p.mark}</span>
                <b>{pick(p, "name", lang)}</b>
                <span>{pick(p, "summary", lang)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="band-dark">
        <div className="wrap section why">
          <div><p className="kicker">{t.whyKicker}</p><h2 className="h2">{t.whyTitle}</h2><p className="lead">{t.whyText}</p></div>
          <div className="why-grid">
            {t.reasons.map((r, i) => (
              <div key={r.title} className="why-card"><small>{String(i + 1).padStart(2, "0")}</small><b>{r.title}</b><span>{r.text}</span></div>
            ))}
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section id="news" className="wrap section">
          <div className="section-head" style={{ marginBottom: 36 }}>
            <div><p className="kicker">{t.newsKicker}</p><h2 className="h2">{t.newsTitle}</h2></div>
            <Link href={`/${lang}/news`} className="link-under">{t.allNews}</Link>
          </div>
          <div className="news-grid">{news.map((n, i) => <NewsCard key={n.id} n={n} lang={lang} index={i} />)}</div>
        </section>
      )}

      <div style={{ paddingTop: news.length ? 0 : 88 }}>
        <ContactSection lang={lang} t={t} s={s} products={products} />
      </div>
    </>
  )
}
