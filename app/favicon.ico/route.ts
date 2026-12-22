// أيقونة المتصفح الافتراضية: شعار الصبّاح (الشعار المرفوع من الإعدادات يحلّ محلها عبر <link rel="icon">)
// تحويل بمسار نسبي: req.url على Render هو http://localhost:10000/... فالرابط المطلق يشير لعنوان داخلي لا يصله المتصفح
export function GET() {
  return new Response(null, { status: 308, headers: { Location: "/brand/sabbah-mark.png" } })
}
