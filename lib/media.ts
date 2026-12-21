import "server-only"
import { q1 } from "@/lib/db"

// الصور تُحفظ في Postgres: قرص Render يُمسح مع كل نشر. SVG ممنوع (قد يحمل سكربت).
const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"])
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024

/** يحفظ صورة مرفوعة ويعيد رقمها؛ null إن لم يُرفع ملف. يرمي رسالة عربية عند الخطأ. */
export async function saveUpload(file: FormDataEntryValue | null): Promise<number | null> {
  if (!file || typeof file === "string" || file.size === 0) return null
  if (!ALLOWED.has(file.type)) throw new Error("نوع الصورة غير مدعوم — PNG أو JPG أو WEBP أو GIF")
  if (file.size > MAX_IMAGE_BYTES) throw new Error("حجم الصورة أكبر من 4 ميغابايت")
  const data = Buffer.from(await file.arrayBuffer())
  const row = await q1<{ id: number }>(`INSERT INTO media (filename, mime, data) VALUES ($1, $2, $3) RETURNING id`,
    [file.name.slice(0, 200), file.type, data])
  return row!.id
}
