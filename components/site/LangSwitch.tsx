"use client"

import { usePathname, useRouter } from "next/navigation"
import type { Lang } from "@/lib/i18n"

// نفس الصفحة باللغة الأخرى، ويُحفظ الاختيار في كوكي لزيارة «/» القادمة
export function LangSwitch({ lang, label, title }: { lang: Lang; label: string; title: string }) {
  const pathname = usePathname() || `/${lang}`
  const router = useRouter()
  const other: Lang = lang === "ar" ? "en" : "ar"
  const target = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`)
  return (
    <button type="button" className="btn btn-lang" title={title} lang={other}
      onClick={() => { document.cookie = `ss_lang=${other}; path=/; max-age=31536000; samesite=lax`; router.push(target + window.location.hash) }}>
      <span className="lang-long">{title}</span><span className="lang-short" aria-hidden="true">{label}</span>
    </button>
  )
}
