import "server-only"
import { q, q1 } from "@/lib/db"
import { describeDbError } from "@/lib/db-error"
import { SEED_PRODUCTS, SETTING_DEFAULTS } from "@/lib/seed"

export type Settings = typeof SETTING_DEFAULTS
export type Product = { id: number; slug: string; mark: string; name_ar: string; name_en: string; summary_ar: string; summary_en: string; body_ar: string; body_en: string; image_id: number | null; sort: number; is_published: boolean }
export type News = { id: number; slug: string; tag_ar: string; tag_en: string; title_ar: string; title_en: string; excerpt_ar: string; excerpt_en: string; body_ar: string; body_en: string; image_id: number | null; published_on: string; is_published: boolean }

// الموقع العام يبقى ظاهراً إن تعذّر الاتصال بقاعدة البيانات: النصوص والأنظمة الافتراضية، بلا أخبار.
// السبب يُسجَّل في سجل الخادم ويظهر في /api/health. لوحة الإدارة لا تستخدم هذا الاحتياط.
async function orFallback<T>(read: () => Promise<T>, fallback: T, what: string): Promise<T> {
  try { return await read() } catch (error) {
    console.error(`[db] ${what}: ${describeDbError(error)}`)
    return fallback
  }
}

const FALLBACK_PRODUCTS: Product[] = SEED_PRODUCTS.map((p, i) => ({ ...p, id: -(i + 1), body_ar: "", body_en: "", image_id: null, sort: (i + 1) * 10, is_published: true }))

export async function getSettings(): Promise<Settings> {
  return orFallback(async () => {
    const rows = await q<{ key: string; value: string }>(`SELECT key, value FROM settings`)
    return { ...SETTING_DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) }
  }, { ...SETTING_DEFAULTS }, "settings")
}

export async function listProducts(all = false): Promise<Product[]> {
  if (all) return q<Product>(`SELECT * FROM products ORDER BY sort, id`)
  return orFallback(() => q<Product>(`SELECT * FROM products WHERE is_published ORDER BY sort, id`), FALLBACK_PRODUCTS, "products")
}

export const getProduct = (slug: string) =>
  orFallback(() => q1<Product>(`SELECT * FROM products WHERE slug = $1 AND is_published`, [slug]), FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null, "product")

export async function listNews(limit = 50, all = false): Promise<News[]> {
  const read = () => q<News>(`SELECT *, published_on::text AS published_on FROM news ${all ? "" : "WHERE is_published"} ORDER BY news.published_on DESC, news.id DESC LIMIT $1`, [limit])
  return all ? read() : orFallback(read, [], "news")
}

export const getNews = (slug: string) =>
  orFallback(() => q1<News>(`SELECT *, published_on::text AS published_on FROM news WHERE slug = $1 AND is_published`, [slug]), null, "news item")

export const mediaUrl = (id: number | string | null | undefined) => (id ? `/api/media/${id}` : null)

/** رابط آمن للشبكات الاجتماعية: http(s) فقط */
export const safeUrl = (value: string) => (/^https?:\/\//i.test(value.trim()) ? value.trim() : "")

/** رابط أزرار «عرض تجريبي» (الإعدادات ⇐ وإلا نون ERP التجريبي) */
export const demoUrl = (s: Settings) => safeUrl(s.demo_url || "") || "https://noonerp.sabbahsoft.com"
