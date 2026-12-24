import { NextResponse, type NextRequest } from "next/server"

// «/» ⇐ «/ar» دائماً؛ «/en» فقط لزائر اختار الإنجليزية بنفسه من زر اللغة (كوكي ss_lang في متصفحه وحده).
// لغة المتصفح لا تُعتمد: أغلب الأجهزة مضبوطة على الإنجليزية فكان الزوار الجدد يرون الموقع بالإنجليزية.
export function middleware(request: NextRequest) {
  const lang = request.cookies.get("ss_lang")?.value === "en" ? "en" : "ar"
  const response = NextResponse.redirect(new URL(`/${lang}`, request.url))
  // التحويل يختلف بحسب الزائر ⇐ لا يُخزَّن في المتصفح أو أي وسيط (CDN)
  response.headers.set("Cache-Control", "private, no-store")
  return response
}

export const config = { matcher: ["/"] }
