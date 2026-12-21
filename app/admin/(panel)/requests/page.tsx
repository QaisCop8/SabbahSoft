import Link from "next/link"
import { q } from "@/lib/db"
import { STATUS_LABEL } from "@/components/admin/status"
import { Notice } from "@/components/admin/Notice"

export default async function Requests({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams
  const status = ["new", "contacted", "closed"].includes(sp.status) ? sp.status : ""
  const search = (sp.q || "").trim().slice(0, 100)
  const rows = await q(`SELECT r.*, COALESCE(p.name_ar, r.product) AS product_name FROM contact_requests r LEFT JOIN products p ON p.slug = r.product
    WHERE ($1 = '' OR r.status = $1) AND ($2 = '' OR r.name ILIKE '%' || $2 || '%' OR r.company ILIKE '%' || $2 || '%' OR r.phone ILIKE '%' || $2 || '%' OR r.email ILIKE '%' || $2 || '%')
    ORDER BY r.created_at DESC LIMIT 500`, [status, search])
  const tab = (value: string, label: string) => (
    <Link href={`/admin/requests${value ? `?status=${value}` : ""}`} className={status === value ? "on" : ""}>{label}</Link>
  )
  return (
    <>
      <div className="page-head"><h1>الطلبات</h1>
        <form style={{ display: "flex", gap: 8 }}>
          {status && <input type="hidden" name="status" value={status} />}
          <label className="f"><input name="q" defaultValue={search} placeholder="بحث بالاسم أو الهاتف أو البريد" aria-label="بحث في الطلبات" style={{ width: 260 }} /></label>
          <button className="btn btn-ghost" type="submit">بحث</button>
        </form>
      </div>
      <Notice sp={sp} />
      <div className="filters">{tab("", "الكل")}{tab("new", "جديد")}{tab("contacted", "تم التواصل")}{tab("closed", "مغلق")}</div>
      <div className="table-wrap">
        {rows.length ? (
          <table>
            <thead><tr><th>الاسم</th><th>الشركة</th><th>الهاتف / البريد</th><th>النظام</th><th>اللغة</th><th>الحالة</th><th>التاريخ</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.id}>
                <td><Link className="row-link" href={`/admin/requests/${r.id}`}>{r.name}</Link></td>
                <td>{r.company}</td>
                <td dir="ltr" style={{ textAlign: "end" }}>{r.phone}{r.phone && r.email ? " · " : ""}{r.email}</td>
                <td>{r.product_name}</td><td>{r.lang === "en" ? "EN" : "ع"}</td>
                <td><span className={`tag ${r.status}`}>{STATUS_LABEL[r.status] ?? r.status}</span></td>
                <td>{new Date(r.created_at).toLocaleString("ar", { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            ))}</tbody>
          </table>
        ) : <p className="empty">لا طلبات بهذه الفلاتر</p>}
      </div>
    </>
  )
}
