// أيقونة المتصفح الافتراضية: ورقة نون ERP (الشعار المرفوع من الإعدادات يحلّ محلها عبر <link rel="icon">)
export function GET(req: Request) {
  return Response.redirect(new URL("/brand/noonerp-favicon.png", req.url), 308)
}
