import { requireAdmin } from "@/lib/auth"
import { q1 } from "@/lib/db"
import { logoutAction } from "@/app/admin/actions"
import { SideLink } from "@/components/admin/SideLink"

export default async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin()
  const pending = await q1<{ n: number }>(`SELECT COUNT(*)::int AS n FROM contact_requests WHERE status = 'new'`)
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand" style={{ display: "flex", alignItems: "center", gap: 8 }}><img src="/brand/sabbah-mark.png" alt="" width={30} height={30} />Al-Sabbah</div>
        <SideLink href="/admin" exact>الرئيسية</SideLink>
        <SideLink href="/admin/requests">الطلبات {pending?.n ? <span className="badge">{pending.n}</span> : null}</SideLink>
        <SideLink href="/admin/products">الأنظمة</SideLink>
        <SideLink href="/admin/news">الأخبار</SideLink>
        <SideLink href="/admin/settings">نصوص الموقع والإعدادات</SideLink>
        <SideLink href="/admin/account">الحساب والمديرون</SideLink>
        <span className="grow" />
        <a href="/ar" target="_blank" rel="noopener">عرض الموقع ↗</a>
        <form action={logoutAction}><button type="submit">خروج ({admin.email})</button></form>
      </aside>
      <div className="content">{children}</div>
    </div>
  )
}
