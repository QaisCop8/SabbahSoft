import Link from "next/link"
import { notFound } from "next/navigation"
import { q1 } from "@/lib/db"
import { deleteRequest, updateRequest } from "@/app/admin/actions"
import { STATUS_LABEL } from "@/components/admin/status"
import { Notice } from "@/components/admin/Notice"
import { ConfirmButton } from "@/components/admin/ConfirmButton"

export default async function RequestDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string>> }) {
  const id = Number((await params).id)
  const sp = await searchParams
  const r = Number.isSafeInteger(id) ? await q1(`SELECT r.*, COALESCE(p.name_ar, r.product) AS product_name FROM contact_requests r
    LEFT JOIN products p ON p.slug = r.product WHERE r.id = $1`, [id]) : null
  if (!r) notFound()
  const wa = String(r.phone || "").replace(/\D/g, "")
  return (
    <>
      <div className="page-head">
        <h1>طلب: {r.name}</h1>
        <span className={`tag ${r.status}`}>{STATUS_LABEL[r.status] ?? r.status}</span>
        <Link href="/admin/requests" className="btn btn-ghost">رجوع للطلبات</Link>
      </div>
      <Notice sp={sp} />
      <div className="panel">
        <dl className="kv">
          <dt>الاسم</dt><dd>{r.name}</dd>
          <dt>الشركة</dt><dd>{r.company || "—"}</dd>
          <dt>الهاتف</dt><dd dir="ltr" style={{ textAlign: "end" }}>{r.phone ? <a href={`tel:${r.phone}`}>{r.phone}</a> : "—"}{wa && <> · <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}</dd>
          <dt>البريد</dt><dd dir="ltr" style={{ textAlign: "end" }}>{r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : "—"}</dd>
          <dt>النظام المطلوب</dt><dd>{r.product_name || "—"}</dd>
          <dt>لغة الزائر</dt><dd>{r.lang === "en" ? "English" : "العربية"}</dd>
          <dt>التاريخ</dt><dd>{new Date(r.created_at).toLocaleString("ar", { dateStyle: "full", timeStyle: "short" })}</dd>
          <dt>الرسالة</dt><dd>{r.message || "—"}</dd>
        </dl>
      </div>
      <form action={updateRequest} className="panel">
        <h2>المتابعة</h2>
        <input type="hidden" name="id" value={r.id} />
        <div className="fields">
          <label className="f">الحالة
            <select name="status" defaultValue={r.status}>
              {Object.entries(STATUS_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="f full">ملاحظات داخلية<textarea name="admin_note" rows={4} defaultValue={r.admin_note} /></label>
        </div>
        <div className="form-bar"><button className="btn btn-primary" type="submit">حفظ</button></div>
      </form>
      <form action={deleteRequest}>
        <input type="hidden" name="id" value={r.id} />
        <ConfirmButton message="حذف هذا الطلب نهائياً؟">حذف الطلب نهائياً</ConfirmButton>
      </form>
    </>
  )
}
