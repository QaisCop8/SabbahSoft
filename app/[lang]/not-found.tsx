import Link from "next/link"

export default function NotFound() {
  return (
    <section className="article" style={{ textAlign: "center" }}>
      <h1>404</h1>
      <p>الصفحة غير موجودة — Page not found</p>
      <Link href="/" className="btn btn-dark btn-lg">SabbahSoft</Link>
    </section>
  )
}
