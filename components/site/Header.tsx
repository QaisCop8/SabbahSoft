import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import { Logo } from "@/components/site/Icons"
import { LangSwitch } from "@/components/site/LangSwitch"

export function Brand({ lang, logoId }: { lang: Lang; logoId?: string }) {
  return (
    <Link href={`/${lang}`} className="brand" aria-label="SabbahSoft">
      <span className="brand-mark">{logoId ? <img src={`/api/media/${logoId}`} alt="" /> : <Logo />}</span>
      <span className="brand-name">Sabbah<span>Soft</span></span>
    </Link>
  )
}

export function Header({ lang, t, logoId }: { lang: Lang; t: Dict; logoId?: string }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand lang={lang} logoId={logoId} />
        <nav className="nav" aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main menu"}>
          <Link href={`/${lang}#solutions`}>{t.navSolutions}</Link>
          <Link href={`/${lang}#why`}>{t.navWhy}</Link>
          <Link href={`/${lang}/news`}>{t.navNews}</Link>
          <Link href={`/${lang}#contact`}>{t.navContact}</Link>
        </nav>
        <span className="grow" />
        <LangSwitch lang={lang} label={t.otherLang} title={t.otherLangLabel} />
        <Link href={`/${lang}#contact`} className="btn btn-accent">{t.requestDemo}</Link>
      </div>
    </header>
  )
}
