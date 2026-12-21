import { getSettings } from "@/lib/content"
import { saveSettings } from "@/app/admin/actions"
import { ImageField, Pair, Text } from "@/components/admin/Fields"
import { Notice } from "@/components/admin/Notice"

export default async function SettingsPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams
  const s = await getSettings()
  return (
    <>
      <div className="page-head"><h1>نصوص الموقع والإعدادات</h1></div>
      <Notice sp={sp} />
      <form action={saveSettings}>
        <div className="panel">
          <h2>الواجهة الرئيسية</h2>
          <div className="fields">
            <Pair base="hero_badge" label="الشارة فوق العنوان" row={s} />
            <Pair base="hero_title" label="العنوان الرئيسي" row={s} area rows={2} hint="سطر جديد = سطر جديد في العنوان" />
            <Pair base="hero_text" label="النص تحت العنوان" row={s} area rows={3} />
            <Pair base="about" label="نبذة عن الشركة" row={s} area rows={3} hint="تُستخدم في وصف الموقع لمحركات البحث" />
            <Text name="demo_url" label="رابط «عرض تجريبي»" row={s} dir="ltr" hint="كل أزرار «عرض تجريبي» تفتح هذا الرابط — https://noonerp.sabbahsoft.com" />
          </div>
        </div>
        <div className="panel">
          <h2>بيانات الاتصال</h2>
          <div className="fields">
            <Text name="phone" label="الهاتف" row={s} dir="ltr" />
            <Text name="whatsapp" label="واتساب" row={s} dir="ltr" hint="بالمفتاح الدولي، يظهر زر واتساب عائم في الموقع" />
            <Text name="email" label="البريد الإلكتروني" row={s} dir="ltr" type="email" />
            <Pair base="address" label="العنوان" row={s} />
          </div>
          <p style={{ color: "var(--muted)", fontSize: 13, margin: "12px 0 0" }}>ما يبقى فارغاً لا يظهر في الموقع.</p>
        </div>
        <div className="panel">
          <h2>الشبكات الاجتماعية</h2>
          <div className="fields">
            <Text name="facebook" label="Facebook" row={s} dir="ltr" hint="رابط كامل يبدأ بـ https://" />
            <Text name="instagram" label="Instagram" row={s} dir="ltr" />
            <Text name="linkedin" label="LinkedIn" row={s} dir="ltr" />
            <Text name="youtube" label="YouTube" row={s} dir="ltr" />
          </div>
        </div>
        <div className="panel">
          <h2>الهوية</h2>
          <div className="fields">
            <label className="f">لون الإبراز<input type="color" name="accent_color" defaultValue={s.accent_color} /><small>الأزرار والروابط وقسم التواصل</small></label>
            <ImageField name="logo" label="الشعار (يظهر في رأس الموقع وأيقونة المتصفح)" currentId={s.logo_media_id || null} removeName="remove_logo" />
          </div>
        </div>
        <div className="form-bar"><button className="btn btn-primary" type="submit">حفظ الإعدادات</button></div>
      </form>
    </>
  )
}
