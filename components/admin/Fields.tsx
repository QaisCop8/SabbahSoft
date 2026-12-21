// حقول نماذج الإدارة — زوج عربي/إنجليزي لكل نص يظهر في الموقع

type Row = Record<string, any>

export function Text({ name, label, row, hint, dir, required, type = "text", full }: { name: string; label: string; row?: Row; hint?: string; dir?: "ltr" | "rtl"; required?: boolean; type?: string; full?: boolean }) {
  return (
    <label className={`f${full ? " full" : ""}`}>{label}{required ? " *" : ""}
      <input name={name} type={type} dir={dir} defaultValue={row?.[name] ?? ""} />
      {hint && <small>{hint}</small>}
    </label>
  )
}

export function Area({ name, label, row, rows = 3, dir, hint }: { name: string; label: string; row?: Row; rows?: number; dir?: "ltr" | "rtl"; hint?: string }) {
  return (
    <label className="f full">{label}
      <textarea name={name} rows={rows} dir={dir} defaultValue={row?.[name] ?? ""} />
      {hint && <small>{hint}</small>}
    </label>
  )
}

/** حقل بالعربي والإنجليزي جنباً إلى جنب */
export function Pair({ base, label, row, area, rows, required, hint }: { base: string; label: string; row?: Row; area?: boolean; rows?: number; required?: boolean; hint?: string }) {
  return area ? (
    <>
      <Area name={`${base}_ar`} label={`${label} (عربي)`} row={row} rows={rows} hint={hint} />
      <Area name={`${base}_en`} label={`${label} (English)`} row={row} rows={rows} dir="ltr" />
    </>
  ) : (
    <>
      <Text name={`${base}_ar`} label={`${label} (عربي)`} row={row} required={required} hint={hint} />
      <Text name={`${base}_en`} label={`${label} (English)`} row={row} dir="ltr" />
    </>
  )
}

export function ImageField({ name, label, currentId, removeName }: { name: string; label: string; currentId?: number | string | null; removeName: string }) {
  return (
    <div className="f full" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
      {currentId ? <img className="thumb" src={`/api/media/${currentId}`} alt="" /> : null}
      <label className="f" style={{ flex: 1, minWidth: 240 }}>{label}
        <input name={name} type="file" accept="image/png,image/jpeg,image/webp,image/gif" style={{ paddingTop: 8 }} />
        <small>PNG أو JPG أو WEBP أو GIF، حتى 4 ميغابايت</small>
      </label>
      {currentId ? <label className="check"><input type="checkbox" name={removeName} />حذف الصورة الحالية</label> : null}
    </div>
  )
}

export function Check({ name, label, checked }: { name: string; label: string; checked?: boolean }) {
  return <label className="check"><input type="checkbox" name={name} defaultChecked={checked} />{label}</label>
}
