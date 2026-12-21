import { q } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"
import { addAdmin, changePassword, toggleAdmin } from "@/app/admin/actions"
import { Notice } from "@/components/admin/Notice"

export default async function Account({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const me = await requireAdmin()
  const sp = await searchParams
  const admins = await q(`SELECT id, email, name, is_active, created_at FROM admin_users ORDER BY id`)
  return (
    <>
      <div className="page-head"><h1>الحساب والمديرون</h1></div>
      <Notice sp={sp} />
      <form action={changePassword} className="panel">
        <h2>تغيير كلمة المرور</h2>
        <div className="fields">
          <label className="f">كلمة المرور الحالية<input name="current" type="password" dir="ltr" autoComplete="current-password" required /></label>
          <label className="f">كلمة المرور الجديدة<input name="next" type="password" dir="ltr" autoComplete="new-password" minLength={10} required /><small>10 أحرف على الأقل</small></label>
        </div>
        <div className="form-bar"><button className="btn btn-primary" type="submit">تغيير</button></div>
      </form>
      <div className="panel">
        <h2>المديرون</h2>
        <div className="table-wrap" style={{ marginBottom: 18 }}>
          <table>
            <thead><tr><th>البريد</th><th>الاسم</th><th>الحالة</th><th></th></tr></thead>
            <tbody>{admins.map((a) => (
              <tr key={a.id}>
                <td dir="ltr" style={{ textAlign: "end" }}>{a.email}</td><td>{a.name}</td>
                <td><span className={`tag ${a.is_active ? "on" : "off"}`}>{a.is_active ? "فعّال" : "موقوف"}</span></td>
                <td>{a.id !== me.id && (
                  <form action={toggleAdmin}><input type="hidden" name="id" value={a.id} />
                    <button className="btn btn-ghost" type="submit">{a.is_active ? "إيقاف" : "تفعيل"}</button></form>
                )}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <form action={addAdmin}>
          <div className="fields">
            <label className="f">البريد الإلكتروني<input name="email" type="email" dir="ltr" required /></label>
            <label className="f">الاسم<input name="name" type="text" /></label>
            <label className="f">كلمة المرور<input name="password" type="password" dir="ltr" autoComplete="new-password" minLength={10} required /><small>10 أحرف على الأقل</small></label>
          </div>
          <div className="form-bar"><button className="btn btn-dark" type="submit">إضافة مدير</button></div>
        </form>
      </div>
    </>
  )
}
