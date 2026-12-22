import Link from "next/link"

export default function NotFound() {
  return (
    <section className="article" style={{ textAlign: "center", paddingTop: 96 }}>
      <h1 style={{ fontSize: "clamp(80px, 14vw, 160px)", margin: 0, color: "var(--accent)" }}>404</h1>
      <p>الصفحة غير موجودة — Page not found</p>
      <Link href="/" className="btn btn-primary btn-lg">Al-Sabbah</Link>
    </section>
  )
}
