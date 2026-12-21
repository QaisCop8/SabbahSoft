import Link from "next/link"
import { q, q1 } from "@/lib/db"
import { STATUS_LABEL } from "@/components/admin/status"

export default async function Dashboard() {
  const [counts, latest] = await Promise.all([
    q1<{ fresh: number; month: number; products: number; news: number }>(`SELECT
      (SELECT COUNT(*)::int FROM contact_requests WHERE status = 'new') AS fresh,
      (SELECT COUNT(*)::int FROM contact_requests WHERE created_at >= date_trunc('month', now())) AS month,
      (SELECT COUNT(*)::int FROM products WHERE is_published) AS products,
      (SELECT COUNT(*)::int FROM news WHERE is_published) AS news`),
    q(`SELECT id, name, company, phone, status, created_at FROM contact_requests ORDER BY created_at DESC LIMIT 6`),
  ])
  return (
    <>
      <div className="page-head"><h1>الرئيسية</h1></div>
      <div className="stats">
        <Link href="/admin/requests?status=new" className="stat hot"><small>طلبات جديدة</small><b>{counts?.fresh ?? 0}</b></Link>
        <div className="stat"><small>طلبات هذا الشهر</small><b>{counts?.month ?? 0}</b></div>
        <Link href="/admin/products" className="stat"><small>أنظمة منشورة</small><b>{counts?.products ?? 0}</b></Link>
        <Link href="/admin/news" className="stat"><small>أخبار منشورة</small><b>{counts?.news ?? 0}</b></Link>
      </div>
      <div className="panel">
        <h2>آخر الطلبات</h2>
        {latest.length ? (
          <div className="table-wrap" style={{ border: 0 }}>
            <table>
              <thead><tr><th>الاسم</th><th>الشركة</th><th>الهاتف</th><th>الحالة</th><th>التاريخ</th></tr></thead>
              <tbody>{latest.map((r) => (
                <tr key={r.id}>
                  <td><Link className="row-link" href={`/admin/requests/${r.id}`}>{r.name}</Link></td><td>{r.company}</td>
                  <td dir="ltr" style={{ textAlign: "end" }}>{r.phone}</td>
                  <td><span className={`tag ${r.status}`}>{STATUS_LABEL[r.status as string] ?? r.status}</span></td>
                  <td>{new Date(r.created_at).toLocaleString("ar", { dateStyle: "medium", timeStyle: "short" })}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <p className="empty">لا طلبات بعد. ستظهر هنا رسائل نموذج «طلب عرض تجريبي».</p>}
      </div>
    </>
  )
}
