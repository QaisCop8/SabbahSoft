// رسالة نجاح/خطأ بعد إجراء (تُمرَّر في الرابط ?ok= أو ?err=)
export function Notice({ sp }: { sp: Record<string, string | undefined> }) {
  if (sp.err) return <p className="alert err" role="alert">{sp.err}</p>
  if (sp.ok) return <p className="alert ok" role="status">{sp.ok}</p>
  return null
}
