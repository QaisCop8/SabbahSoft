"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { q, q1 } from "@/lib/db"
import { checkPassword, endOtherSessions, hashPassword, login, logout, requireAdmin } from "@/lib/auth"
import { saveUpload } from "@/lib/media"
import { SETTING_DEFAULTS } from "@/lib/seed"

// كل إجراء يتحقق من جلسة المدير بنفسه (الإجراءات نقاط نهاية عامة يمكن استدعاؤها مباشرة)
const str = (form: FormData, key: string, max = 4000) => String(form.get(key) ?? "").trim().slice(0, max)
const back = (path: string, msg: string, kind: "ok" | "err" = "ok"): never => redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(msg)}`)
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const slugify = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80)
const refreshSite = () => { revalidatePath("/", "layout") }

export async function loginAction(form: FormData) {
  const error = await login(str(form, "email", 200), String(form.get("password") ?? ""))
  if (error) back("/admin/login", error, "err")
  redirect("/admin")
}

export async function logoutAction() {
  await logout()
  redirect("/admin/login")
}

// ---------- الأنظمة ----------
export async function saveProduct(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id")) || 0
  const path = `/admin/products/${id || "new"}`
  const name_ar = str(form, "name_ar", 120)
  if (!name_ar) back(path, "اسم النظام بالعربي مطلوب", "err")
  const slug = str(form, "slug", 80).toLowerCase() || slugify(str(form, "name_en", 120))
  if (!SLUG.test(slug)) back(path, "الرابط: حروف إنجليزية صغيرة وأرقام وشرطات فقط", "err")
  const dup = await q1(`SELECT 1 FROM products WHERE slug = $1 AND id <> $2`, [slug, id])
  if (dup) back(path, "الرابط مستخدم لنظام آخر", "err")
  let imageId: number | null = null
  try { imageId = await saveUpload(form.get("image")) } catch (e) { back(path, (e as Error).message, "err") }
  const removeImage = form.get("remove_image") === "on"
  const values = [slug, str(form, "mark", 4), name_ar, str(form, "name_en", 120), str(form, "summary_ar", 400), str(form, "summary_en", 400),
    str(form, "body_ar", 20000), str(form, "body_en", 20000), Number(form.get("sort")) || 0, form.get("is_published") === "on"]
  let savedId = id
  if (id) {
    await q(`UPDATE products SET slug=$1, mark=$2, name_ar=$3, name_en=$4, summary_ar=$5, summary_en=$6, body_ar=$7, body_en=$8, sort=$9, is_published=$10,
      image_id = CASE WHEN $12::int IS NOT NULL THEN $12::int WHEN $13 THEN NULL ELSE image_id END, updated_at=now() WHERE id=$11`, [...values, id, imageId, removeImage])
  } else {
    const row = await q1<{ id: number }>(`INSERT INTO products (slug, mark, name_ar, name_en, summary_ar, summary_en, body_ar, body_en, sort, is_published, image_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id`, [...values, imageId])
    savedId = row!.id
  }
  refreshSite()
  back(`/admin/products/${savedId}`, "تم الحفظ")
}

export async function deleteProduct(form: FormData) {
  await requireAdmin()
  await q(`DELETE FROM products WHERE id = $1`, [Number(form.get("id")) || 0])
  refreshSite()
  back("/admin/products", "تم حذف النظام")
}

// ---------- الأخبار ----------
export async function saveNews(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id")) || 0
  const path = `/admin/news/${id || "new"}`
  const title_ar = str(form, "title_ar", 200)
  if (!title_ar) back(path, "عنوان الخبر بالعربي مطلوب", "err")
  const slug = str(form, "slug", 80).toLowerCase() || slugify(str(form, "title_en", 200)) || `news-${Date.now().toString(36)}`
  if (!SLUG.test(slug)) back(path, "الرابط: حروف إنجليزية صغيرة وأرقام وشرطات فقط", "err")
  const dup = await q1(`SELECT 1 FROM news WHERE slug = $1 AND id <> $2`, [slug, id])
  if (dup) back(path, "الرابط مستخدم لخبر آخر", "err")
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(form, "published_on", 10)) ? str(form, "published_on", 10) : new Date().toISOString().slice(0, 10)
  let imageId: number | null = null
  try { imageId = await saveUpload(form.get("image")) } catch (e) { back(path, (e as Error).message, "err") }
  const removeImage = form.get("remove_image") === "on"
  const values = [slug, str(form, "tag_ar", 60), str(form, "tag_en", 60), title_ar, str(form, "title_en", 200), str(form, "excerpt_ar", 500), str(form, "excerpt_en", 500),
    str(form, "body_ar", 50000), str(form, "body_en", 50000), date, form.get("is_published") === "on"]
  let savedId = id
  if (id) {
    await q(`UPDATE news SET slug=$1, tag_ar=$2, tag_en=$3, title_ar=$4, title_en=$5, excerpt_ar=$6, excerpt_en=$7, body_ar=$8, body_en=$9, published_on=$10, is_published=$11,
      image_id = CASE WHEN $13::int IS NOT NULL THEN $13::int WHEN $14 THEN NULL ELSE image_id END, updated_at=now() WHERE id=$12`, [...values, id, imageId, removeImage])
  } else {
    const row = await q1<{ id: number }>(`INSERT INTO news (slug, tag_ar, tag_en, title_ar, title_en, excerpt_ar, excerpt_en, body_ar, body_en, published_on, is_published, image_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id`, [...values, imageId])
    savedId = row!.id
  }
  refreshSite()
  back(`/admin/news/${savedId}`, "تم الحفظ")
}

export async function deleteNews(form: FormData) {
  await requireAdmin()
  await q(`DELETE FROM news WHERE id = $1`, [Number(form.get("id")) || 0])
  refreshSite()
  back("/admin/news", "تم حذف الخبر")
}

// ---------- الطلبات ----------
const STATUSES = ["new", "contacted", "closed"]
export async function updateRequest(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id")) || 0
  const status = String(form.get("status"))
  if (!STATUSES.includes(status)) back(`/admin/requests/${id}`, "حالة غير صحيحة", "err")
  await q(`UPDATE contact_requests SET status=$1, admin_note=$2, updated_at=now() WHERE id=$3`, [status, str(form, "admin_note", 4000), id])
  back(`/admin/requests/${id}`, "تم الحفظ")
}

export async function deleteRequest(form: FormData) {
  await requireAdmin()
  await q(`DELETE FROM contact_requests WHERE id = $1`, [Number(form.get("id")) || 0])
  back("/admin/requests", "تم حذف الطلب")
}

// ---------- الإعدادات ----------
export async function saveSettings(form: FormData) {
  await requireAdmin()
  for (const key of Object.keys(SETTING_DEFAULTS)) {
    if (key === "logo_media_id" || !form.has(key)) continue
    let value = str(form, key, 2000)
    if (key === "accent_color" && !/^#[0-9a-f]{6}$/i.test(value)) value = SETTING_DEFAULTS.accent_color
    if (["facebook", "instagram", "linkedin", "youtube"].includes(key) && value && !/^https?:\/\//i.test(value)) back("/admin/settings", "روابط الشبكات تبدأ بـ https://", "err")
    await q(`INSERT INTO settings (key, value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [key, value])
  }
  let logo: number | null = null
  try { logo = await saveUpload(form.get("logo")) } catch (e) { back("/admin/settings", (e as Error).message, "err") }
  if (logo || form.get("remove_logo") === "on") {
    await q(`INSERT INTO settings (key, value) VALUES ('logo_media_id',$1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [logo ? String(logo) : ""])
  }
  refreshSite()
  back("/admin/settings", "تم حفظ الإعدادات")
}

// ---------- الحساب والمديرون ----------
export async function changePassword(form: FormData) {
  const admin = await requireAdmin()
  const current = String(form.get("current") ?? "")
  const next = String(form.get("next") ?? "")
  const user = await q1<{ password_hash: string }>(`SELECT password_hash FROM admin_users WHERE id = $1`, [admin.id])
  if (!user || !(await checkPassword(current, user.password_hash))) back("/admin/account", "كلمة المرور الحالية غير صحيحة", "err")
  if (next.length < 10) back("/admin/account", "كلمة المرور الجديدة 10 أحرف على الأقل", "err")
  await q(`UPDATE admin_users SET password_hash = $1 WHERE id = $2`, [await hashPassword(next), admin.id])
  await endOtherSessions(admin.id)
  back("/admin/account", "تم تغيير كلمة المرور")
}

export async function addAdmin(form: FormData) {
  await requireAdmin()
  const email = str(form, "email", 200).toLowerCase()
  const password = String(form.get("password") ?? "")
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) back("/admin/account", "بريد غير صحيح", "err")
  if (password.length < 10) back("/admin/account", "كلمة المرور 10 أحرف على الأقل", "err")
  const dup = await q1(`SELECT 1 FROM admin_users WHERE email = $1`, [email])
  if (dup) back("/admin/account", "هذا البريد مسجّل", "err")
  await q(`INSERT INTO admin_users (email, name, password_hash) VALUES ($1,$2,$3)`, [email, str(form, "name", 120), await hashPassword(password)])
  back("/admin/account", "تمت إضافة المدير")
}

export async function toggleAdmin(form: FormData) {
  const admin = await requireAdmin()
  const id = Number(form.get("id")) || 0
  if (id === admin.id) back("/admin/account", "لا يمكنك إيقاف حسابك", "err")
  await q(`UPDATE admin_users SET is_active = NOT is_active WHERE id = $1`, [id])
  await q(`DELETE FROM admin_sessions WHERE user_id = $1`, [id])
  back("/admin/account", "تم التحديث")
}
