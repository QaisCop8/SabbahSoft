// أيقونة المتصفح الافتراضية (الشعار المرفوع من الإعدادات يحلّ محلها عبر <link rel="icon">)
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#101828"/><path d="M45 17.5c-3.2-3.4-8-5.3-13.3-5.3-8 0-13.3 4.3-13.3 10.1 0 13.3 26.6 6.9 26.6 20.2 0 6.1-5.9 10.1-13.8 10.1-5.6 0-10.6-2.1-14.1-5.9" fill="none" stroke="#2547F4" stroke-width="6.4" stroke-linecap="round"/></svg>`

export function GET() {
  return new Response(SVG, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } })
}
