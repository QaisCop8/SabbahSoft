import { NextResponse } from "next/server"
import { q1 } from "@/lib/db"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isSafeInteger(id) || id <= 0) return new NextResponse(null, { status: 404 })
  const row = await q1<{ mime: string; data: Buffer }>(`SELECT mime, data FROM media WHERE id = $1`, [id])
  if (!row) return new NextResponse(null, { status: 404 })
  // الصورة لا تتغير بعد رفعها (التعديل يرفع صورة جديدة برقم جديد) ⇐ تخزين طويل
  return new NextResponse(new Uint8Array(row.data), {
    headers: { "Content-Type": row.mime, "Cache-Control": "public, max-age=31536000, immutable", "Content-Security-Policy": "default-src 'none'" },
  })
}
