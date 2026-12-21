import "server-only"
import { q, q1 } from "@/lib/db"
import { SETTING_DEFAULTS } from "@/lib/seed"

export type Settings = typeof SETTING_DEFAULTS
export type Product = { id: number; slug: string; mark: string; name_ar: string; name_en: string; summary_ar: string; summary_en: string; body_ar: string; body_en: string; image_id: number | null; sort: number; is_published: boolean }
export type News = { id: number; slug: string; tag_ar: string; tag_en: string; title_ar: string; title_en: string; excerpt_ar: string; excerpt_en: string; body_ar: string; body_en: string; image_id: number | null; published_on: string; is_published: boolean }

export async function getSettings(): Promise<Settings> {
  const rows = await q<{ key: string; value: string }>(`SELECT key, value FROM settings`)
  return { ...SETTING_DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) }
}

export const listProducts = (all = false) =>
  q<Product>(`SELECT * FROM products ${all ? "" : "WHERE is_published"} ORDER BY sort, id`)

export const getProduct = (slug: string) => q1<Product>(`SELECT * FROM products WHERE slug = $1 AND is_published`, [slug])

export const listNews = (limit = 50, all = false) =>
  q<News>(`SELECT *, published_on::text AS published_on FROM news ${all ? "" : "WHERE is_published"} ORDER BY published_on DESC, id DESC LIMIT $1`, [limit])

export const getNews = (slug: string) => q1<News>(`SELECT *, published_on::text AS published_on FROM news WHERE slug = $1 AND is_published`, [slug])

export const mediaUrl = (id: number | string | null | undefined) => (id ? `/api/media/${id}` : null)

/** رابط آمن للشبكات الاجتماعية: http(s) فقط */
export const safeUrl = (value: string) => (/^https?:\/\//i.test(value.trim()) ? value.trim() : "")
