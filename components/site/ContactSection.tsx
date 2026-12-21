import type { Dict, Lang } from "@/lib/i18n"
import { pick } from "@/lib/i18n"
import type { Product, Settings } from "@/lib/content"
import { ContactForm } from "@/components/site/ContactForm"
import { Mail, Phone, Pin, Whatsapp } from "@/components/site/Icons"
import { waLink } from "@/components/site/Footer"

export function ContactSection({ lang, t, s, products, preset }: { lang: Lang; t: Dict; s: Settings; products: Product[]; preset?: string }) {
  const address = lang === "ar" ? s.address_ar : s.address_en || s.address_ar
  const wa = waLink(s.whatsapp)
  const ar = lang === "ar"
  return (
    <section id="contact" className="wrap section">
      <div className="contact">
        <div className="contact-info">
          <div className="contact-card">
            <p className="kicker">{t.contactKicker}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
          </div>
          {s.phone && <a className="contact-line" href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}><span className="ic"><Phone size={20} /></span><span><small>{ar ? "الهاتف" : "Phone"}</small><bdi dir="ltr">{s.phone}</bdi></span></a>}
          {wa && <a className="contact-line" href={wa} target="_blank" rel="noopener noreferrer"><span className="ic"><Whatsapp size={20} /></span><span><small>WhatsApp</small><bdi dir="ltr">{s.whatsapp}</bdi></span></a>}
          {s.email && <a className="contact-line" href={`mailto:${s.email}`}><span className="ic"><Mail size={20} /></span><span><small>{ar ? "البريد" : "Email"}</small><bdi dir="ltr">{s.email}</bdi></span></a>}
          {address && <div className="contact-line"><span className="ic"><Pin size={20} /></span><span><small>{ar ? "العنوان" : "Address"}</small>{address}</span></div>}
        </div>
        <ContactForm lang={lang} t={t} preset={preset} products={products.map((p) => ({ slug: p.slug, name: pick(p, "name", lang) }))} />
      </div>
    </section>
  )
}
