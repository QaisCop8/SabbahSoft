import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import { ArrowOut } from "@/components/site/Icons"
import { LangSwitch } from "@/components/site/LangSwitch"

/** شعار نون ERP (أو الشعار المرفوع من الإعدادات) */
export function Brand({ lang, logoId, dark }: { lang: Lang; logoId?: string; dark?: boolean }) {
  const src = logoId ? `/api/media/${logoId}` : dark ? "/brand/noonerp-logo-dark.png" : "/brand/noonerp-logo.png"
  return (
    <Link href={`/${lang}`} className="brand" aria-label="Noon ERP">
      <img src={src} alt="Noon ERP — نون ERP" width={152} height={40} />
    </Link>
  )
}

/** زر «عرض تجريبي»: يفتح نون ERP التجريبي في تبويب جديد */
export function DemoButton({ href, label, className = "btn btn-primary", size }: { href: string; label: string; className?: string; size?: number }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      <span>{label}</span><ArrowOut size={size ?? 16} />
    </a>
  )
}

export function Header({ lang, t, logoId, demo }: { lang: Lang; t: Dict; logoId?: string; demo: string }) {
  return (
    <header className="site-header">
      <div className="wrap navbar">
        <Brand lang={lang} logoId={logoId} />
        <nav className="nav" aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main menu"}>
          <Link href={`/${lang}#platform`}>{t.platformKicker}</Link>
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
