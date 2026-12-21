import Link from "next/link"
import { listNews } from "@/lib/content"
import { Notice } from "@/components/admin/Notice"

export default async function NewsAdmin({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams
  const rows = await listNews(500, true)
  return (
    <>
      <div className="page-head"><h1>الأخبار</h1><Link href="/admin/news/new" className="btn btn-primary">+ خبر جديد</Link></div>
      <Notice sp={sp} />
      <div className="table-wrap">
        {rows.length ? (
          <table>
            <thead><tr><th>التاريخ</th><th>العنوان</th><th>التصنيف</th><th>الحالة</th></tr></thead>
            <tbody>{rows.map((n) => (
              <tr key={n.id}>
                <td dir="ltr" style={{ textAlign: "end" }}>{n.published_on}</td>
                <td><Link className="row-link" href={`/admin/news/${n.id}`}>{n.title_ar}</Link></td>
                <td>{n.tag_ar}</td>
                <td><span className={`tag ${n.is_published ? "on" : "off"}`}>{n.is_published ? "منشور" : "مسودة"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        ) : <p className="empty">لا أخبار بعد. قسم الأخبار لا يظهر في الصفحة الرئيسية حتى يُنشر أول خبر.</p>}
      </div>
    </>
  )
}
