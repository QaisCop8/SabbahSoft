import Link from "next/link"
import { pick, T, type Lang } from "@/lib/i18n"
import { demoUrl, getSettings, listNews, listProducts, mediaUrl } from "@/lib/content"
import { Arrow, CAP_ICONS, Check, ModuleIcon, WHY_ICONS } from "@/components/site/Icons"
import { DemoButton } from "@/components/site/Header"
import { Mockup } from "@/components/site/Mockup"
import { ContactSection } from "@/components/site/ContactSection"
import { NewsCard } from "@/components/site/NewsCard"

export const dynamic = "force-dynamic"

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = T[lang]
  const [s, products, news] = await Promise.all([getSettings(), listProducts(), listNews(3)])
  const demo = demoUrl(s)
  const rtl = lang === "ar"
  // العنوان في سطر واحد: الجزء الأول أصغر وداكن، والثاني أكبر وأخضر (السطر الجديد في الإعدادات يفصل الجزأين)
  const [lead, ...restTitle] = (rtl ? s.hero_title_ar : s.hero_title_en).split("\n").map((x) => x.trim()).filter(Boolean)
  const strong = restTitle.join(" ")

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          {(rtl ? s.hero_badge_ar : s.hero_badge_en)?.trim() ? <p className="eyebrow"><span className="pulse" />{rtl ? s.hero_badge_ar : s.hero_badge_en}</p> : null}
          <h1 className="hero-title">
            {strong ? <><span className="t1">{lead}</span> <span className="t2">{strong}</span></> : <span className="t2">{lead}</span>}
          </h1>
          <p className="hero-text">{rtl ? s.hero_text_ar : s.hero_text_en}</p>
          <div className="hero-cta">
            <DemoButton href={demo} label={t.tryNoon} className="btn btn-primary btn-lg" size={18} />
            <Link href={`/${lang}#contact`} className="btn btn-outline btn-lg">{t.contactTitle}</Link>
          </div>
          <ul className="perks">{t.perks.map((p) => <li key={p}><Check size={15} />{p}</li>)}</ul>
        </div>
        <div className="wrap"><Mockup t={t} rtl={rtl} /></div>
      </section>

      <section className="sectors" aria-label={t.sectorsLabel}>
        <div className="wrap">
          <p>{t.sectorsLabel}</p>
          <div className="sector-row">
            {products.map((p) => (
              <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`}><ModuleIcon slug={p.slug} size={18} />{pick(p, "name", lang)}</Link>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="section">
        <div className="wrap">
          <div className="head center">
            <p className="kicker">{t.platformKicker}</p>
            <h2 className="h2">{t.platformTitle}</h2>
            <p className="lead">{t.platformText}</p>
          </div>
          <div className="caps">
            {t.caps.map((c, i) => { const I = CAP_ICONS[i]; return (
              <div key={c.title} className="cap"><span className="cap-ic"><I size={22} /></span><h3>{c.title}</h3><p>{c.text}</p></div>
            ) })}
          </div>
        </div>
      </section>

      <section id="solutions" className="section tint">
        <div className="wrap">
          <div className="head split">
            <div><p className="kicker">{t.solutionsKicker}</p><h2 className="h2">{t.solutionsTitle}</h2></div>
            <p className="lead">{t.solutionsText}</p>
          </div>
          <div className="systems">
            {products.map((p, i) => i === 0 ? (
              <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`} className="sys sys-main">
                <span className="sys-badge">{t.featured}</span>
                <img className="sys-logo" src="/brand/noonerp-logo-dark.png" alt="" width={170} height={45} />
                <h3>{pick(p, "name", lang)}</h3>
                <p>{pick(p, "summary", lang)}</p>
                <ul>{t.noonModules.map((m) => <li key={m}><Check size={15} />{m}</li>)}</ul>
                <span className="go">{t.open}<Arrow rtl={rtl} size={16} /></span>
              </Link>
            ) : (
              <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`} className="sys">
                <span className="sys-ic">{p.image_id ? <img src={mediaUrl(p.image_id)!} alt="" /> : <ModuleIcon slug={p.slug} />}</span>
                <h3>{pick(p, "name", lang)}</h3>
                <p>{pick(p, "summary", lang)}</p>
                <span className="go">{t.open}<Arrow rtl={rtl} size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="section">
        <div className="wrap why">
          <div className="why-head">
            <p className="kicker">{t.whyKicker}</p>
            <h2 className="h2">{t.whyTitle}</h2>
            <p className="lead">{t.whyText}</p>
            <DemoButton href={demo} label={t.tryDemo} className="btn btn-primary" />
          </div>
          <div className="why-grid">
            {t.reasons.map((r, i) => { const I = WHY_ICONS[i]; return (
              <div key={r.title} className="why-card"><span className="cap-ic"><I size={22} /></span><h3>{r.title}</h3><p>{r.text}</p></div>
            ) })}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="cta-band">
          <img className="cta-leaf" src="/brand/noonerp-mark.png" alt="" aria-hidden="true" />
          <div className="cta-text"><h2>{t.bandTitle}</h2><p>{t.bandText}</p></div>
          <div className="cta-row">
            <DemoButton href={demo} label={t.tryNoon} className="btn btn-white btn-lg" size={18} />
            <Link href={`/${lang}#contact`} className="btn btn-ghost-light btn-lg">{t.navContact}</Link>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section id="news" className="section" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <div className="head split">
              <div><p className="kicker">{t.newsKicker}</p><h2 className="h2">{t.newsTitle}</h2></div>
              <Link href={`/${lang}/news`} className="link-arrow">{t.allNews}<Arrow rtl={rtl} size={16} /></Link>
            </div>
            <div className="news-grid">{news.map((n) => <NewsCard key={n.id} n={n} lang={lang} />)}</div>
          </div>
        </section>
      )}

      <ContactSection lang={lang} t={t} s={s} products={products} />
    </>
  )
}
