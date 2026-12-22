import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import { ArrowOut } from "@/components/site/Icons"
import { LangSwitch } from "@/components/site/LangSwitch"

/** شعار شركة الصبّاح (أو الشعار المرفوع من الإعدادات) */
export function Brand({ lang, logoId }: { lang: Lang; logoId?: string }) {
  return (
    <Link href={`/${lang}`} className="brand" aria-label="Al-Sabbah Software Solutions">
      <span className="brand-mark"><img src={logoId ? `/api/media/${logoId}` : "/brand/sabbah-mark.png"} alt="" width={40} height={36} /></span>
      <span className="brand-text">
        <span className="brand-name">Al-Sabbah</span>
        <span className="brand-sub">{lang === "ar" ? "شركة الصبّاح للبرمجة" : "Software Solutions"}</span>
      </span>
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
          <Link href={`/${lang}`}>{t.navHome}</Link>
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
