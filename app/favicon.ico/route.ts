// أيقونة المتصفح الافتراضية: شعار الصبّاح (الشعار المرفوع من الإعدادات يحلّ محلها عبر <link rel="icon">)
export function GET(req: Request) {
  return Response.redirect(new URL("/brand/sabbah-mark.png", req.url), 308)
}
