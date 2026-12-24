import "server-only"
import { Pool, type QueryResultRow } from "pg"
import bcrypt from "bcryptjs"
import { SEED_PRODUCTS, SETTING_DEFAULTS } from "@/lib/seed"

// اتصال واحد لكل عملية. على Render: الرابط الداخلي (اسم خادم بلا نقاط) لا يحتاج SSL، والخارجي يحتاجه.
function needsSsl(url: string) {
  if (process.env.DATABASE_SSL) return process.env.DATABASE_SSL === "true"
  try {
    const host = new URL(url).hostname
    return host.includes(".") && host !== "localhost" && host !== "127.0.0.1"
  } catch { return false }
}

const globalForDb = globalThis as unknown as { __ssPool?: Pool; __ssReady?: Promise<void> }

function pool() {
  if (!globalForDb.__ssPool) {
    const url = process.env.DATABASE_URL
    if (!url) throw new Error("DATABASE_URL is not set")
    globalForDb.__ssPool = new Pool({ connectionString: url, ssl: needsSsl(url) ? { rejectUnauthorized: false } : undefined, max: 8 })
  }
  return globalForDb.__ssPool
}

/** استعلام بعد التأكد من الجداول (مرة واحدة لكل عملية) */
export async function q<T extends QueryResultRow = any>(text: string, params: unknown[] = []): Promise<T[]> {
  await ready()
  const res = await pool().query<T>(text, params as any[])
  return res.rows
}

export async function q1<T extends QueryResultRow = any>(text: string, params: unknown[] = []): Promise<T | null> {
  return (await q<T>(text, params))[0] ?? null
}

function ready() {
  if (!globalForDb.__ssReady) globalForDb.__ssReady = migrate().catch((error) => { globalForDb.__ssReady = undefined; throw error })
  return globalForDb.__ssReady
}

async function migrate() {
  const db = pool()
  await db.query(`
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS media (
      id SERIAL PRIMARY KEY, filename TEXT NOT NULL, mime TEXT NOT NULL, data BYTEA NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY, slug TEXT NOT NULL UNIQUE, mark TEXT NOT NULL DEFAULT '',
      name_ar TEXT NOT NULL, name_en TEXT NOT NULL DEFAULT '', summary_ar TEXT NOT NULL DEFAULT '', summary_en TEXT NOT NULL DEFAULT '',
      body_ar TEXT NOT NULL DEFAULT '', body_en TEXT NOT NULL DEFAULT '', image_id INT REFERENCES media(id) ON DELETE SET NULL,
      sort INT NOT NULL DEFAULT 0, is_published BOOLEAN NOT NULL DEFAULT true, updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS news (
      id SERIAL PRIMARY KEY, slug TEXT NOT NULL UNIQUE, tag_ar TEXT NOT NULL DEFAULT '', tag_en TEXT NOT NULL DEFAULT '',
      title_ar TEXT NOT NULL, title_en TEXT NOT NULL DEFAULT '', excerpt_ar TEXT NOT NULL DEFAULT '', excerpt_en TEXT NOT NULL DEFAULT '',
      body_ar TEXT NOT NULL DEFAULT '', body_en TEXT NOT NULL DEFAULT '', image_id INT REFERENCES media(id) ON DELETE SET NULL,
      published_on DATE NOT NULL DEFAULT CURRENT_DATE, is_published BOOLEAN NOT NULL DEFAULT false, updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS contact_requests (
      id SERIAL PRIMARY KEY, kind TEXT NOT NULL DEFAULT 'demo', name TEXT NOT NULL, company TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', product TEXT NOT NULL DEFAULT '', message TEXT NOT NULL DEFAULT '',
      lang TEXT NOT NULL DEFAULT 'ar', status TEXT NOT NULL DEFAULT 'new', admin_note TEXT NOT NULL DEFAULT '', ip TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE INDEX IF NOT EXISTS contact_requests_status_idx ON contact_requests (status, created_at DESC);
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL DEFAULT '', password_hash TEXT NOT NULL,
      is_active BOOLEAN NOT NULL DEFAULT true, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY, user_id INT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
  `)

  // القيم الافتراضية للإعدادات: تُضاف الناقصة فقط، فلا تُمسح تعديلات لوحة الإدارة
  for (const [key, value] of Object.entries(SETTING_DEFAULTS)) {
    await db.query(`INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`, [key, value])
  }
  // إعادة التصميم 2026-12: لون الإبراز الافتراضي القديم (الأزرق) ⇐ الجديد، ما لم يختر المدير لوناً آخر
  await db.query(`UPDATE settings SET value = $1 WHERE key = 'accent_color' AND lower(value) IN ('#2547f4', '#c2410c')`, [SETTING_DEFAULTS.accent_color])
  // نبذة الشركة: النصوص الافتراضية القديمة ⇐ الجديدة (بلا «باللغة العربية»)، ما لم يكتب المدير نصاً آخر
  await db.query(`UPDATE settings SET value = $1 WHERE key = 'about_ar' AND value IN ($2, $3)`, [SETTING_DEFAULTS.about_ar,
    "صبّاح سوفت شركة برمجيات تطوّر أنظمة إدارة الأعمال باللغة العربية.", "شركة الصبّاح للبرمجة تطوّر أنظمة إدارة الأعمال باللغة العربية."])
  await db.query(`UPDATE settings SET value = $1 WHERE key = 'about_en' AND value IN ($2, $3)`, [SETTING_DEFAULTS.about_en,
    "SabbahSoft builds Arabic-first business management software.", "Al-Sabbah Software Solutions builds Arabic-first business management software."])
  // 2026-12-24: أُزيلت الشارة فوق عنوان الصفحة الرئيسية ⇐ تفريغ النص الافتراضي القديم، ما لم يكتب المدير نصاً آخر
  await db.query(`UPDATE settings SET value = '' WHERE (key = 'hero_badge_ar' AND value = $1) OR (key = 'hero_badge_en' AND value = $2)`,
    ["برمجيات أعمال عربية متكاملة", "Complete Arabic-first business software"])
  // الأنظمة: تُزرع مرة واحدة فقط (جدول فارغ)
  const { rows: [{ n }] } = await db.query(`SELECT COUNT(*)::int AS n FROM products`)
  if (!n) {
    for (const [i, p] of SEED_PRODUCTS.entries()) {
      await db.query(`INSERT INTO products (slug, mark, name_ar, name_en, summary_ar, summary_en, sort) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [p.slug, p.mark, p.name_ar, p.name_en, p.summary_ar, p.summary_en, (i + 1) * 10])
    }
  }
  // أول مدير: من متغيرات البيئة، فقط إن لم يوجد أي مدير
  const { rows: [{ admins }] } = await db.query(`SELECT COUNT(*)::int AS admins FROM admin_users`)
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!admins && email && password) {
    await db.query(`INSERT INTO admin_users (email, name, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING`,
      [email, "Admin", await bcrypt.hash(password, 12)])
  }
  await db.query(`DELETE FROM admin_sessions WHERE expires_at < now()`)
}
