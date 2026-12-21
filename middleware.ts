import { NextResponse, type NextRequest } from "next/server"

// «/» ⇐ «/ar» (أو «/en» إن كان المتصفح إنجليزياً ولم يختر الزائر لغة من قبل)
export function middleware(request: NextRequest) {
  const chosen = request.cookies.get("ss_lang")?.value
  const accept = request.headers.get("accept-language") || ""
  const lang = chosen === "en" || chosen === "ar" ? chosen : /^\s*ar/i.test(accept) || !/^\s*en/i.test(accept) ? "ar" : "en"
  return NextResponse.redirect(new URL(`/${lang}`, request.url))
}

export const config = { matcher: ["/"] }
