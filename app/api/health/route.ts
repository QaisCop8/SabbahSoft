import { NextResponse } from "next/server"
import { q } from "@/lib/db"

export const dynamic = "force-dynamic"

// فحص Render: يفشل إن تعذر الاتصال بقاعدة البيانات
export async function GET() {
  try {
    await q(`SELECT 1`)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 })
  }
}
