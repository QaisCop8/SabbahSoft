"use client"

import { useState } from "react"
import type { Dict, Lang } from "@/lib/i18n"

export function ContactForm({ lang, t, products, preset }: { lang: Lang; t: Dict; products: { slug: string; name: string }[]; preset?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState("")

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    if (!data.name?.trim() || !(data.phone?.trim() || data.email?.trim())) { setState("error"); setError(t.errRequired); return }
    setState("sending"); setError("")
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang }) })
      if (!res.ok) throw new Error()
      form.reset(); setState("sent")
    } catch { setState("error"); setError(t.errSend) }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>{t.fName}<input name="name" type="text" autoComplete="name" required maxLength={120} /></label>
      <label>{t.fCompany}<input name="company" type="text" autoComplete="organization" maxLength={160} /></label>
      <label>{t.fPhone}<input name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={40} /></label>
      <label>{t.fEmail}<input name="email" type="email" dir="ltr" autoComplete="email" maxLength={160} /></label>
      <label className="full">{t.fProduct}
        <select name="product" defaultValue={preset || products[0]?.slug}>
          {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label className="full">{t.fMessage}<textarea name="message" rows={4} maxLength={3000} /></label>
      {/* حقل فخ للروبوتات: مخفي عن الزوار */}
      <input className="hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state === "sent" && <p className="msg ok" role="status">{t.sent}</p>}
      {state === "error" && <p className="msg err" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary btn-lg full" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
    </form>
  )
}
