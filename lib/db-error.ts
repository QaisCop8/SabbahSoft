/** سبب فشل قاعدة البيانات بكلام واضح، دون كشف كلمة المرور أو رابط الاتصال */
export function describeDbError(error: unknown): string {
  const e = error as { code?: string; message?: string }
  const msg = String(e?.message || error || "")
  if (/DATABASE_URL is not set/.test(msg)) return "DATABASE_URL is not set on the web service (Render → service → Environment)."
  if (e?.code === "ENOTFOUND" || e?.code === "EAI_AGAIN") return "Database host not found: check DATABASE_URL. The Internal URL only works when the database and web service are in the same Render region."
  if (e?.code === "ECONNREFUSED" || e?.code === "ETIMEDOUT") return "Cannot reach the database server: check DATABASE_URL and that the database is running."
  if (e?.code === "28P01") return "Wrong database user or password in DATABASE_URL."
  if (e?.code === "3D000") return "The database name in DATABASE_URL does not exist."
  if (/SSL|ssl/.test(msg)) return "SSL problem connecting to the database. Set DATABASE_SSL=true for the External URL, or use the Internal URL."
  // باقي الأخطاء: الرسالة دون أي رابط اتصال
  return `${e?.code ? `[${e.code}] ` : ""}${msg.replace(/postgres(ql)?:\/\/\S+/gi, "postgres://***").slice(0, 300)}`
}
