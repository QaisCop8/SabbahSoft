import Link from "next/link"
import { notFound } from "next/navigation"
import { q1 } from "@/lib/db"
import type { News } from "@/lib/content"
import { deleteNews, saveNews } from "@/app/admin/actions"
import { Check, ImageField, Pair, Text } from "@/components/admin/Fields"
import { Notice } from "@/components/admin/Notice"
import { ConfirmButton } from "@/components/admin/ConfirmButton"

export default async function NewsEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string>> }) {
  const raw = (await params).id
  const sp = await searchParams
  const isNew = raw === "new"
  const n = isNew ? null : await q1<News>(`SELECT *, published_on::text AS published_on FROM news WHERE id = $1`, [Number(raw) || 0])
  if (!isNew && !n) notFound()
  const row = n ?? { published_on: new Date().toISOString().slice(0, 10) }
  return (
    <>
      <div className="page-head">
        <h1>{isNew ? "خبر جديد" : n!.title_ar}</h1>
        {n?.is_published && <a className="btn btn-ghost" href={`/ar/news/${n.slug}`} target="_blank" rel="noopener">عرض في الموقع ↗</a>}
        <Link href="/admin/news" className="btn btn-ghost">رجوع</Link>
      </div>
      <Notice sp={sp} />
      <form action={saveNews} className="panel">
        <input type="hidden" name="id" value={n?.id ?? ""} />
        <div className="fields">
          <Pair base="title" label="العنوان" row={row} required />
          <Pair base="tag" label="التصنيف" row={row} hint="يظهر على صورة الخبر" />
          <Text name="published_on" label="تاريخ النشر" type="date" row={row} dir="ltr" />
          <Text name="slug" label="الرابط" row={row} dir="ltr" hint="حروف إنجليزية صغيرة وشرطات. فارغ = من العنوان الإنجليزي" />
          <Check name="is_published" label="منشور في الموقع" checked={n?.is_published ?? false} />
          <Pair base="excerpt" label="الملخص" row={row} area rows={2} hint="يظهر في بطاقة الخبر" />
          <Pair base="body" label="نص الخبر" row={row} area rows={10} hint="سطر فارغ يفصل الفقرات" />
          <ImageField name="image" label="صورة الخبر" currentId={n?.image_id} removeName="remove_image" />
        </div>
        <div className="form-bar"><button className="btn btn-primary" type="submit">حفظ</button></div>
      </form>
      {n && (
        <form action={deleteNews}>
          <input type="hidden" name="id" value={n.id} />
          <ConfirmButton message={`حذف الخبر «${n.title_ar}» نهائياً؟`}>حذف الخبر</ConfirmButton>
        </form>
      )}
    </>
  )
}
