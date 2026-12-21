import { NextResponse, type NextRequest } from "next/server"
import { q } from "@/lib/db"

// حد بسيط لكل IP: 5 طلبات كل 10 دقائق (ذاكرة الخادم — خادم واحد على Render)
const hits = new Map<string, number[]>()
const limited = (ip: string) => {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now); hits.set(ip, recent)
  return recent.length > 5
}
const clean = (value: unknown, max: number) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max)

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }) }
  // حقل الفخ: الروبوت يعبّئه، فنردّ بنجاح دون حفظ
  if (clean(body.website, 200)) return NextResponse.json({ ok: true })
  const ip = (request.headers.get("x-forwarded-for")?.split(",")[0] || "").trim()
  if (ip && limited(ip)) return NextResponse.json({ error: "too many requests" }, { status: 429 })

  const name = clean(body.name, 120)
  const phone = clean(body.phone, 40)
  const email = clean(body.email, 160)
  if (!name || !(phone || email)) return NextResponse.json({ error: "name and phone or email are required" }, { status: 400 })
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "invalid email" }, { status: 400 })
  const message = String(body.message ?? "").trim().slice(0, 3000)
  await q(`INSERT INTO contact_requests (kind, name, company, phone, email, product, message, lang, ip) VALUES ('demo',$1,$2,$3,$4,$5,$6,$7,$8)`,
    [name, clean(body.company, 160), phone, email, clean(body.product, 80), message, body.lang === "en" ? "en" : "ar", ip.slice(0, 64)])
  return NextResponse.json({ ok: true })
}
