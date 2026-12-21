import { NextResponse } from "next/server"
import { q } from "@/lib/db"
import { describeDbError } from "@/lib/db-error"

export const dynamic = "force-dynamic"

// فحص Render + تشخيص: يذكر سبب فشل الاتصال بقاعدة البيانات (بلا كلمات مرور)
export async function GET() {
  try {
    await q(`SELECT 1`)
    return NextResponse.json({ ok: true, database: "connected" })
  } catch (error) {
    return NextResponse.json({ ok: false, database: describeDbError(error) }, { status: 503 })
  }
}
