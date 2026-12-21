import Link from "next/link"
import { notFound } from "next/navigation"
import { q1 } from "@/lib/db"
import type { Product } from "@/lib/content"
import { deleteProduct, saveProduct } from "@/app/admin/actions"
import { Check, ImageField, Pair, Text } from "@/components/admin/Fields"
import { Notice } from "@/components/admin/Notice"
import { ConfirmButton } from "@/components/admin/ConfirmButton"

export default async function ProductEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string>> }) {
  const raw = (await params).id
  const sp = await searchParams
  const isNew = raw === "new"
  const p = isNew ? null : await q1<Product>(`SELECT * FROM products WHERE id = $1`, [Number(raw) || 0])
  if (!isNew && !p) notFound()
  return (
    <>
      <div className="page-head">
        <h1>{isNew ? "نظام جديد" : p!.name_ar}</h1>
        {p && <a className="btn btn-ghost" href={`/ar/solutions/${p.slug}`} target="_blank" rel="noopener">عرض في الموقع ↗</a>}
        <Link href="/admin/products" className="btn btn-ghost">رجوع</Link>
      </div>
      <Notice sp={sp} />
      <form action={saveProduct} className="panel">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <div className="fields">
          <Pair base="name" label="اسم النظام" row={p ?? undefined} required />
          <Text name="slug" label="الرابط" row={p ?? undefined} dir="ltr" hint="حروف إنجليزية صغيرة وشرطات. فارغ = من الاسم الإنجليزي" />
          <Text name="mark" label="حرف الأيقونة" row={p ?? undefined} hint="حرف أو حرفان يظهران في البطاقة إن لم تُرفع صورة" />
          <Text name="sort" label="الترتيب" type="number" row={p ?? { sort: 100 }} dir="ltr" hint="الأصغر يظهر أولاً" />
          <Check name="is_published" label="منشور في الموقع" checked={p ? p.is_published : true} />
          <Pair base="summary" label="وصف قصير" row={p ?? undefined} area rows={2} hint="يظهر في بطاقة النظام" />
          <Pair base="body" label="الوصف الكامل" row={p ?? undefined} area rows={8} hint="صفحة النظام. سطر فارغ يفصل الفقرات" />
          <ImageField name="image" label="صورة النظام" currentId={p?.image_id} removeName="remove_image" />
        </div>
        <div className="form-bar"><button className="btn btn-primary" type="submit">حفظ</button></div>
      </form>
      {p && (
        <form action={deleteProduct}>
          <input type="hidden" name="id" value={p.id} />
          <ConfirmButton message={`حذف «${p.name_ar}» من الموقع نهائياً؟`}>حذف النظام</ConfirmButton>
        </form>
      )}
    </>
  )
}
