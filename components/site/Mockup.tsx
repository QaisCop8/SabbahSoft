import type { Dict } from "@/lib/i18n"
import { Chart, Check, Ledger, Box, Cart, Truck, Cheque, Grid } from "@/components/site/Icons"

// شاشة توضيحية لنون ERP (HTML/SVG، أرقام للعرض فقط) — aria-hidden لأنها زخرفية
const MENU_ICONS = [Grid, Cart, Truck, Box, Ledger, Cheque, Chart]
const SERIES = [38, 52, 46, 61, 57, 74, 68]

export function Mockup({ t, rtl }: { t: Dict; rtl: boolean }) {
  const m = t.mock
  const w = 520, h = 150, max = 80
  const pts = SERIES.map((v, i) => [(rtl ? SERIES.length - 1 - i : i) * (w / (SERIES.length - 1)), h - (v / max) * h] as const)
  const ordered = [...pts].sort((a, b) => a[0] - b[0])
  const line = ordered.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
  const last = pts[pts.length - 1]
  return (
    <div className="mock-wrap" aria-hidden="true">
      <div className="mock">
        <div className="mock-top">
          <img src="/brand/noonerp-mark.png" alt="" width={22} height={22} />
          <span className="mock-search" />
          <span className="mock-chip">{m.branch}</span>
          <span className="mock-avatar" />
        </div>
        <div className="mock-body">
          <aside className="mock-side">
            {m.menu.map((label, i) => { const I = MENU_ICONS[i] ?? Grid; return <span key={label} className={i === 0 ? "on" : ""}><I size={15} />{label}</span> })}
          </aside>
          <div className="mock-main">
            <div className="mock-title">{m.title}</div>
            <div className="mock-kpis">
              {m.kpis.map((k) => (
                <div key={k.label} className="mock-kpi">
                  <small>{k.label}</small>
                  <b dir="ltr">{k.value}</b>
                  <em className={k.delta.startsWith("-") ? "down" : "up"} dir="ltr">{k.delta}</em>
                </div>
              ))}
            </div>
            <div className="mock-grid">
              <div className="mock-card">
                <div className="mock-card-h">{m.chart}</div>
                <svg viewBox={`-6 -10 ${w + 12} ${h + 20}`} className="mock-chart" preserveAspectRatio="none">
                  {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} className="gl" />)}
                  <path d={`${line} L${w},${h} L0,${h} Z`} className="area" />
                  <path d={line} className="ln" />
                  <circle cx={last[0]} cy={last[1]} r="5" className="pt" />
                </svg>
                <div className="mock-days">{m.days.map((d) => <span key={d}>{d}</span>)}</div>
              </div>
              <div className="mock-card">
                <div className="mock-card-h">{m.table}</div>
                <table className="mock-table">
                  <thead><tr>{m.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                  <tbody>
                    {m.rows.map((r) => (
                      <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td dir="ltr">{r[2]}</td><td><i className={r === m.rows[2] ? "draft" : "ok"}>{r[3]}</i></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="float float-a"><span className="ic"><Check size={16} /></span>{m.toast}</div>
      <div className="float float-b"><span className="ic warn"><Box size={16} /></span>{m.low}</div>
    </div>
  )
}
