import { redirect } from "next/navigation"
import { currentAdmin } from "@/lib/auth"
import { loginAction } from "@/app/admin/actions"
import { Notice } from "@/components/admin/Notice"

export default async function Login({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  if (await currentAdmin()) redirect("/admin")
  const sp = await searchParams
  return (
    <div className="login">
      <form action={loginAction} className="panel">
        <img src="/brand/sabbah-logo.png" alt="Al-Sabbah Software Solutions" style={{ width: 170, height: "auto", margin: "0 auto 6px", display: "block" }} />
        <p>تسجيل الدخول إلى لوحة الإدارة</p>
        <Notice sp={sp} />
        <div style={{ display: "grid", gap: 14 }}>
          <label className="f">البريد الإلكتروني<input name="email" type="email" dir="ltr" autoComplete="username" required autoFocus /></label>
          <label className="f">كلمة المرور<input name="password" type="password" dir="ltr" autoComplete="current-password" required /></label>
          <button className="btn btn-primary" type="submit" style={{ marginTop: 6 }}>دخول</button>
        </div>
      </form>
    </div>
  )
}
