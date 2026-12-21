import type { MetadataRoute } from "next"
import { listNews, listProducts } from "@/lib/content"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = (process.env.SITE_URL || "https://sabbahsoft.com").replace(/\/$/, "")
  const [products, news] = await Promise.all([listProducts(), listNews(500)])
  const both = (path: string, lastModified?: string) =>
    (["ar", "en"] as const).map((lang) => ({ url: `${site}/${lang}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined }))
  return [
    ...both(""), ...both("/news"),
    ...products.flatMap((p) => both(`/solutions/${p.slug}`)),
    ...news.flatMap((n) => both(`/news/${n.slug}`, n.published_on)),
  ]
}
