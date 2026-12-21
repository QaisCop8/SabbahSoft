import "server-only"
import { createHash, randomBytes } from "node:crypto"
import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { q, q1 } from "@/lib/db"

const COOKIE = "ss_admin"
const SESSION_DAYS = 7
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

export type Admin = { id: number; email: string; name: string }

export async function currentAdmin(): Promise<Admin | null> {
  const token = (await cookies()).get(COOKIE)?.value
  if (!token) return null
  return q1<Admin>(`SELECT u.id, u.email, u.name FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
    WHERE s.token_hash = $1 AND s.expires_at > now() AND u.is_active`, [hashToken(token)])
}

/** لكل صفحة وإجراء في لوحة الإدارة: بلا جلسة ⇐ صفحة الدخول */
export async function requireAdmin(): Promise<Admin> {
  const admin = await currentAdmin()
  if (!admin) redirect("/admin/login")
  return admin
}

// محاولات الدخول الفاشلة لكل IP (في الذاكرة — يكفي لخادم واحد على Render)
const failures = new Map<string, { count: number; until: number }>()
export async function clientIp() {
  const h = await headers()
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "").trim()
}

export async function login(email: string, password: string): Promise<string | null> {
  const ip = await clientIp()
  const now = Date.now()
  const f = failures.get(ip)
  if (f && f.count >= 5 && f.until > now) return "محاولات كثيرة — حاول بعد 15 دقيقة"
  const user = await q1<{ id: number; password_hash: string }>(`SELECT id, password_hash FROM admin_users WHERE email = $1 AND is_active`, [email.trim().toLowerCase()])
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    const next = f && f.until > now ? f.count + 1 : 1
    failures.set(ip, { count: next, until: now + 15 * 60_000 })
    return "البريد أو كلمة المرور غير صحيحة"
  }
  failures.delete(ip)
  const token = randomBytes(32).toString("hex")
  await q(`INSERT INTO admin_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '${SESSION_DAYS} days')`, [hashToken(token), user.id])
  ;(await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production", maxAge: SESSION_DAYS * 86400,
  })
  return null
}

export async function logout() {
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  if (token) await q(`DELETE FROM admin_sessions WHERE token_hash = $1`, [hashToken(token)])
  jar.delete(COOKIE)
}

/** بعد تغيير كلمة المرور: إنهاء جلسات المستخدم على الأجهزة الأخرى، وإبقاء الحالية */
export async function endOtherSessions(userId: number) {
  const token = (await cookies()).get(COOKIE)?.value
  await q(`DELETE FROM admin_sessions WHERE user_id = $1 AND token_hash <> $2`, [userId, token ? hashToken(token) : ""])
}

export const hashPassword =(password: string) => bcrypt.hash(password, 12)
export const checkPassword = (password: string, hash: string) => bcrypt.compare(password, hash)
