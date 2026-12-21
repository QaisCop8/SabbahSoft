import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import { ArrowOut, Logo } from "@/components/site/Icons"
import { LangSwitch } from "@/components/site/LangSwitch"

export function Brand({ lang, logoId }: { lang: Lang; logoId?: string }) {
  return (
    <Link href={`/${lang}`} className="brand" aria-label="SabbahSoft">
      <span className="brand-mark">{logoId ? <img src={`/api/media/${logoId}`} alt="" /> : <Logo />}</span>
      <span className="brand-name">Sabbah<span>Soft</span></span>
    </Link>
  )
}

/** زر «عرض تجريبي»: يفتح نون ERP التجريبي في تبويب جديد */
export function DemoButton({ href, label, className = "btn btn-accent", size }: { href: string; label: string; className?: string; size?: number }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      <span>{label}</span><ArrowOut size={size ?? 16} />
    </a>
  )
}

export function Header({ lang, t, logoId, demo }: { lang: Lang; t: Dict; logoId?: string; demo: string }) {
  return (
    <header className="site-header">
      <div className="navbar">
        <Brand lang={lang} logoId={logoId} />
        <nav className="nav" aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main menu"}>
          <Link href={`/${lang}#solutions`}>{t.navSolutions}</Link>
          <Link href={`/${lang}#why`}>{t.navWhy}</Link>
          <Link href={`/${lang}/news`}>{t.navNews}</Link>
          <Link href={`/${lang}#contact`}>{t.navContact}</Link>
        </nav>
        <span className="grow" />
        <LangSwitch lang={lang} label={t.otherLang} title={t.otherLangLabel} />
        <DemoButton href={demo} label={t.tryDemo} />
      </div>
    </header>
  )
}
