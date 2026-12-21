"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function SideLink({ href, children, exact }: { href: string; children: React.ReactNode; exact?: boolean }) {
  const path = usePathname() || ""
  const on = exact ? path === href : path === href || path.startsWith(`${href}/`)
  return <Link href={href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>{children}</Link>
}
