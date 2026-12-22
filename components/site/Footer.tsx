import Link from "next/link"
import { pick, type Dict, type Lang } from "@/lib/i18n"
import { safeUrl, type Product, type Settings } from "@/lib/content"
import { Facebook, Instagram, Linkedin, Whatsapp, Youtube } from "@/components/site/Icons"

export const waLink = (number: string) => {
  const digits = number.replace(/\D/g, "")
  return digits ? `https://wa.me/${digits}` : ""
}

export function Footer({ lang, t, s, products }: { lang: Lang; t: Dict; s: Settings; products: Product[] }) {
  const socials = [
    { href: safeUrl(s.facebook), label: "Facebook", icon: <Facebook /> },
    { href: safeUrl(s.instagram), label: "Instagram", icon: <Instagram /> },
    { href: safeUrl(s.linkedin), label: "LinkedIn", icon: <Linkedin /> },
    { href: safeUrl(s.youtube), label: "YouTube", icon: <Youtube /> },
  ].filter((x) => x.href)
  const wa = waLink(s.whatsapp)
  const address = lang === "ar" ? s.address_ar : s.address_en || s.address_ar
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <img className="foot-logo" src="/brand/noonerp-logo-dark.png" alt="Noon ERP — نون ERP" width={190} height={50} />
            <p>{lang === "ar" ? s.about_ar : s.about_en || s.about_ar}</p>
            <p className="credit"><img src="/brand/sabbah-mark.png" alt="" width={22} height={20} />{t.credit}</p>
            {socials.length > 0 && (
              <div className="socials">
                {socials.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>{x.icon}</a>)}
              </div>
            )}
          </div>
          <nav className="foot-col" aria-label={t.footSystems}>
            <h3>{t.footSystems}</h3>
            {products.slice(0, 6).map((p) => <Link key={p.slug} href={`/${lang}/solutions/${p.slug}`}>{pick(p, "name", lang)}</Link>)}
          </nav>
          <nav className="foot-col" aria-label={t.footLinks}>
            <h3>{t.footLinks}</h3>
            <Link href={`/${lang}#why`}>{t.navWhy}</Link>
            <Link href={`/${lang}/news`}>{t.navNews}</Link>
            <Link href={`/${lang}#contact`}>{t.navContact}</Link>
          </nav>
          {(s.phone || s.email || address) && (
            <div className="foot-col">
              <h3>{t.footContact}</h3>
              {s.phone && <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}><bdi dir="ltr">{s.phone}</bdi></a>}
              {s.email && <a href={`mailto:${s.email}`}><bdi dir="ltr">{s.email}</bdi></a>}
              {address && <span>{address}</span>}
            </div>
          )}
        </div>
        <div className="copy"><span>© {new Date().getFullYear()} {lang === "ar" ? "شركة الصبّاح للبرمجة" : "Al-Sabbah Software Solutions"} — {t.rights}</span><span>{t.footerTag}</span></div>
      </div>
      {wa && <a className="wa-float" href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Whatsapp size={28} /></a>}
    </footer>
  )
}
