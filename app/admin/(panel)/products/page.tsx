import Link from "next/link"
import { listProducts } from "@/lib/content"
import { Notice } from "@/components/admin/Notice"

export default async function Products({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams
  const rows = await listProducts(true)
  return (
    <>
      <div className="page-head"><h1>الأنظمة</h1><Link href="/admin/products/new" className="btn btn-primary">+ نظام جديد</Link></div>
      <Notice sp={sp} />
      <div className="table-wrap">
        {rows.length ? (
          <table>
            <thead><tr><th>الترتيب</th><th>الاسم</th><th>English</th><th>الرابط</th><th>الحالة</th></tr></thead>
            <tbody>{rows.map((p) => (
              <tr key={p.id}>
                <td>{p.sort}</td>
                <td><Link className="row-link" href={`/admin/products/${p.id}`}>{p.name_ar}</Link></td>
                <td dir="ltr" style={{ textAlign: "end" }}>{p.name_en}</td>
                <td dir="ltr" style={{ textAlign: "end" }}><a href={`/ar/solutions/${p.slug}`} target="_blank" rel="noopener">/{p.slug}</a></td>
                <td><span className={`tag ${p.is_published ? "on" : "off"}`}>{p.is_published ? "منشور" : "مخفي"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        ) : <p className="empty">لا أنظمة بعد</p>}
      </div>
    </>
  )
}
