"use client"

import { useEffect, useState } from "react"
import { Arrow } from "@/components/site/Icons"

// عرض شرائح لشاشات نون: المحتوى يُرسم على الخادم، وهنا فقط الشريحة الظاهرة (data-active) والأزرار.
// يتوقف عند مرور المؤشر أو التركيز، ولا يتحرك تلقائياً لمن فعّل «تقليل الحركة».
export function Slides({ captions, prev, next, rtl, children }: { captions: string[]; prev: string; next: string; rtl: boolean; children: React.ReactNode }) {
  const count = captions.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setActive((x) => (x + 1) % count), 5500)
    return () => window.clearInterval(id)
  }, [paused, count])
  const go = (i: number) => setActive((i + count) % count)
  return (
    <div className="slides" data-active={active}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {children}
      <div className="slides-bar">
        <button type="button" className="slides-btn" aria-label={prev} onClick={() => go(active - 1)}><Arrow rtl={!rtl} size={18} /></button>
        <div className="slides-mid">
          <p aria-live="polite">{captions[active]}</p>
          <div className="slides-dots">
            {captions.map((c, i) => (
              <button key={c} type="button" aria-label={c} aria-current={i === active ? "true" : undefined} className={i === active ? "on" : ""} onClick={() => go(i)} />
            ))}
          </div>
        </div>
        <button type="button" className="slides-btn" aria-label={next} onClick={() => go(active + 1)}><Arrow rtl={rtl} size={18} /></button>
      </div>
    </div>
  )
}
