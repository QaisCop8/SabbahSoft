import type { Dict } from "@/lib/i18n"
import {
  Bell, Box, Cart, Chart, Cheque, Cross, Dish, Doc, Grid, Ledger, Menu, People, Search, Sparkle, Sun, Trend, Truck, Wallet,
} from "@/components/site/Icons"

// نسخة HTML/SVG من الشاشة الرئيسية في نون ERP — أرقام للعرض فقط، زخرفية (aria-hidden)
const MENU: [typeof Grid, string][] = [
  [Grid, "#1D7A46"], [Sun, "#EA580C"], [Sparkle, "#7C3AED"], [People, "#16A34A"], [Ledger, "#EA580C"], [Cheque, "#16A34A"],
  [Doc, "#16A34A"], [Cross, "#16A34A"], [Box, "#65A30D"], [Cart, "#DC2626"], [Truck, "#2563EB"], [Dish, "#16A34A"],
]
const KPI_TONES = [{ ic: Trend, bg: "#12A06B" }, { ic: Cart, bg: "#2F7BF6" }, { ic: Box, bg: "#9B4DF2" }, { ic: Wallet, bg: "#F0505A" }]
// 30 يوماً: صافي المبيعات / المشتريات / المقبوضات
const SALES = [22, 26, 24, 31, 29, 35, 33, 30, 38, 36, 41, 39, 44, 40, 47, 52, 49, 55, 51, 58, 54, 61, 66, 60, 68, 72, 65, 74, 79, 76]
const BUYS = [12, 10, 15, 13, 11, 18, 14, 12, 16, 20, 15, 13, 19, 17, 14, 22, 18, 16, 21, 19, 17, 24, 20, 18, 23, 21, 26, 22, 20, 25]
const RECV = [16, 18, 17, 21, 20, 24, 22, 23, 26, 25, 28, 27, 31, 29, 32, 35, 33, 37, 36, 40, 38, 42, 45, 43, 47, 50, 48, 52, 55, 53]
const SPARKS = [[4, 6, 5, 8, 7, 11, 10, 14], [6, 5, 7, 6, 9, 8, 10, 12], [7, 9, 6, 8, 10, 7, 9, 8], [5, 8, 6, 9, 7, 10, 9, 11]]

function path(values: number[], w: number, h: number, max: number, rtl: boolean) {
  const n = values.length
  return values.map((v, i) => {
    const x = ((rtl ? n - 1 - i : i) / (n - 1)) * w
    return `${i ? "L" : "M"}${x.toFixed(1)},${(h - (v / max) * h).toFixed(1)}`
  }).join(" ")
}

export function Mockup({ t, rtl }: { t: Dict; rtl: boolean }) {
  const m = t.mock
  const W = 640, H = 190, MAX = 90
  const sales = path(SALES, W, H, MAX, rtl)
  const area = `${sales} L${rtl ? 0 : W},${H} L${rtl ? W : 0},${H} Z`
  return (
    <div className="mock-wrap" aria-hidden="true">
      <div className="nx">
        {/* القائمة الجانبية */}
        <aside className="nx-side">
          <div className="nx-co">
            <img src="/brand/noonerp-mark.png" alt="" width={30} height={30} />
            <div><b>{m.company}</b><small><i />{m.system}</small></div>
          </div>
          <div className="nx-msearch"><Search size={13} />{m.menuSearch}</div>
          <div className="nx-mlabel">{m.menuLabel}</div>
          <nav className="nx-menu">
            {m.menu.map(([label, count], i) => {
              const [I, color] = MENU[i] ?? MENU[0]
              return (
                <span key={label} className={i === 0 ? "on" : ""}>
                  <em style={{ color, background: `${color}14` }}><I size={14} /></em>{label}{count && <u>{count}</u>}
                </span>
              )
            })}
          </nav>
          <div className="nx-online"><i />{m.online}<span>Noon ERP</span></div>
        </aside>

        <div className="nx-app">
          {/* الشريط العلوي */}
          <header className="nx-top">
            <span className="nx-apps"><Grid size={14} />{m.apps}</span>
            <Menu size={18} />
            <b className="nx-crumb">{m.home}</b>
            <span className="nx-search"><Search size={14} />{m.search}<kbd>Ctrl K</kbd></span>
            <span className="nx-branch">{m.branch}</span>
            <span className="nx-icons"><Bell size={16} /><i>1</i></span>
            <span className="nx-user"><b>{m.user}</b><span className="nx-av" /></span>
          </header>
          <div className="nx-tabs"><span><i />{m.home}</span></div>

          <div className="nx-page">
            <div className="nx-head">
              <span className="nx-hic"><Grid size={20} /></span>
              <div><h4>{m.home}</h4><div className="nx-chips"><span>{m.company}</span><span>{m.branch}</span><em>{m.date}</em></div></div>
              <span className="nx-line" />
            </div>

            <div className="nx-kpis">
              {m.kpis.map((k, i) => {
                const { ic: I, bg } = KPI_TONES[i]
                const s = SPARKS[i], sw = 200, sh = 34
                return (
                  <div key={k.label} className="nx-kpi">
                    <div className="nx-kpi-top">
                      <span className="nx-kic" style={{ background: bg }}><I size={16} /></span>
                      <div><small>{k.label}</small><b dir="ltr">{k.value}<sub>{m.currency}</sub></b></div>
                    </div>
                    {i === 3 ? (
                      <div className="nx-cash">{m.cash.map(([l, v], j) => <span key={l} className={j ? "out" : "in"}><small>{l}</small><b dir="ltr">{v}</b></span>)}</div>
                    ) : (
                      <>
                        <p>{k.delta && <em dir="ltr">↗ {k.delta}</em>}{k.note}</p>
                        <svg viewBox={`0 0 ${sw} ${sh}`} preserveAspectRatio="none" className="nx-spark">
                          <path d={path(s, sw, sh - 4, 15, rtl)} />
                        </svg>
                      </>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="nx-row">
              <div className="nx-card nx-chart">
                <div className="nx-card-h">
                  <b><Chart size={15} />{m.chart}</b>
                  <span className="nx-seg"><i className="on">{m.ranges[0]}</i><i>{m.ranges[1]}</i></span>
                </div>
                <div className="nx-legend">{m.legend.map((l, i) => <span key={l}><i className={`c${i}`} />{l}</span>)}</div>
                <svg viewBox={`-4 -6 ${W + 8} ${H + 12}`} preserveAspectRatio="none" className="nx-svg">
                  {[0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="gl" />)}
                  <path d={area} className="area" />
                  <path d={path(BUYS, W, H, MAX, rtl)} className="l1" />
                  <path d={path(RECV, W, H, MAX, rtl)} className="l2" />
                  <path d={sales} className="l0" />
                </svg>
                <div className="nx-dates">{(rtl ? m.dates : [...m.dates]).map((d) => <span key={d}>{d}</span>)}</div>
              </div>
              <div className="nx-card nx-sum">
                <div className="nx-card-h"><b><Ledger size={15} />{m.summary}</b></div>
                {m.sumRows.map(([l, v], i) => <div key={l} className={`nx-sum-row${i === 1 ? " neg" : i === 2 ? " pos" : ""}`}><span>{l}</span><b dir="ltr">{v}</b></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
