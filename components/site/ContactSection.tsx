import type { Dict, Lang } from "@/lib/i18n"
import { pick } from "@/lib/i18n"
import type { Product, Settings } from "@/lib/content"
import { ContactForm } from "@/components/site/ContactForm"
import { Mail, Phone, Pin, Whatsapp } from "@/components/site/Icons"
import { waLink } from "@/components/site/Footer"

export function ContactSection({ lang, t, s, products, preset }: { lang: Lang; t: Dict; s: Settings; products: Product[]; preset?: string }) {
  const address = lang === "ar" ? s.address_ar : s.address_en || s.address_ar
  const wa = waLink(s.whatsapp)
  return (
    <section id="contact" className="wrap" style={{ paddingBottom: 96 }}>
      <div className="contact">
        <div className="contact-side">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <ul>
            {s.phone && <li><Phone size={20} /><a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}><bdi dir="ltr">{s.phone}</bdi></a></li>}
            {wa && <li><Whatsapp size={20} /><a href={wa} target="_blank" rel="noopener noreferrer"><bdi dir="ltr">{s.whatsapp}</bdi></a></li>}
            {s.email && <li><Mail size={20} /><a href={`mailto:${s.email}`}><bdi dir="ltr">{s.email}</bdi></a></li>}
            {address && <li><Pin size={20} />{address}</li>}
          </ul>
        </div>
        <ContactForm lang={lang} t={t} preset={preset} products={products.map((p) => ({ slug: p.slug, name: pick(p, "name", lang) }))} />
      </div>
    </section>
  )
}
