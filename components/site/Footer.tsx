import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import { safeUrl, type Settings } from "@/lib/content"
import { Facebook, Instagram, Linkedin, Whatsapp, Youtube } from "@/components/site/Icons"

export const waLink = (number: string) => {
  const digits = number.replace(/\D/g, "")
  return digits ? `https://wa.me/${digits}` : ""
}

export function Footer({ lang, t, s }: { lang: Lang; t: Dict; s: Settings }) {
  const socials = [
    { href: safeUrl(s.facebook), label: "Facebook", icon: <Facebook /> },
    { href: safeUrl(s.instagram), label: "Instagram", icon: <Instagram /> },
    { href: safeUrl(s.linkedin), label: "LinkedIn", icon: <Linkedin /> },
    { href: safeUrl(s.youtube), label: "YouTube", icon: <Youtube /> },
  ].filter((x) => x.href)
  const wa = waLink(s.whatsapp)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="brand-name">Sabbah<span>Soft</span></span>
        <span style={{ fontSize: 14 }}>{t.footerTag} — sabbahsoft.com</span>
        <span className="grow" />
        <nav aria-label={lang === "ar" ? "روابط التذييل" : "Footer links"} style={{ display: "flex", gap: 22, fontSize: 14 }}>
          <Link href={`/${lang}#solutions`}>{t.navSolutions}</Link>
          <Link href={`/${lang}/news`}>{t.navNews}</Link>
          <Link href={`/${lang}#contact`}>{t.navContact}</Link>
        </nav>
        {socials.length > 0 && (
          <div className="socials">
            {socials.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>{x.icon}</a>)}
          </div>
        )}
        <div className="copy">© {new Date().getFullYear()} SabbahSoft — {t.rights}</div>
      </div>
      {wa && <a className="wa-float" href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Whatsapp size={28} /></a>}
    </footer>
  )
}
