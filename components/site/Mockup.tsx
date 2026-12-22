import type { Dict } from "@/lib/i18n"
import {
  Bell, Box, Cart, Chart, Cheque, Cross, Doc, Grid, Ledger, Menu, People, Register, Search, Sparkle, Sun, Trend, Truck, Wallet,
} from "@/components/site/Icons"
import { Slides } from "@/components/site/Slides"

// نسخة HTML/SVG من شاشات نون ERP في عرض شرائح — أرقام للعرض فقط، زخرفية (aria-hidden)
const MENU: [typeof Grid, string][] = [
  [Grid, "#1D7A46"], [Sun, "#EA580C"], [Sparkle, "#7C3AED"], [People, "#16A34A"], [Ledger, "#EA580C"], [Truck, "#2563EB"],
  [Register, "#0D9488"], [Cart, "#DC2626"], [Cheque, "#16A34A"], [Box, "#65A30D"], [Doc, "#16A34A"], [Cross, "#16A34A"],
]
/** بند القائمة النشط لكل شريحة: الرئيسية، المبيعات، نقاط البيع، القوائم والتقارير */
const SLIDE_MENU = [0, 5, 6, 3]
const SLIDE_ICONS = [Grid, Doc, Register, Ledger]
const KPI_TONES = [{ ic: Trend, bg: "#12A06B" }, { ic: Cart, bg: "#2F7BF6" }, { ic: Box, bg: "#9B4DF2" }, { ic: Wallet, bg: "#F0505A" }]
const SALES = [22, 26, 24, 31, 29, 35, 33, 30, 38, 36, 41, 39, 44, 40, 47, 52, 49, 55, 51, 58, 54, 61, 66, 60, 68, 72, 65, 74, 79, 76]
const BUYS = [12, 10, 15, 13, 11, 18, 14, 12, 16, 20, 15, 13, 19, 17, 14, 22, 18, 16, 21, 19, 17, 24, 20, 18, 23, 21, 26, 22, 20, 25]
const RECV = [16, 18, 17, 21, 20, 24, 22, 23, 26, 25, 28, 27, 31, 29, 32, 35, 33, 37, 36, 40, 38, 42, 45, 43, 47, 50, 48, 52, 55, 53]
const SPARKS = [[4, 6, 5, 8, 7, 11, 10, 14], [6, 5, 7, 6, 9, 8, 10, 12], [7, 9, 6, 8, 10, 7, 9, 8], [5, 8, 6, 9, 7, 10, 9, 11]]
const TILE_COLORS = ["#7C4A1E", "#F59E0B", "#B45309", "#D97706", "#0EA5E9", "#64748B", "#06B6D4", "#16A34A"]

function path(values: number[], w: number, h: number, max: number, rtl: boolean) {
  const n = values.length
  return values.map((v, i) => {
    const x = ((rtl ? n - 1 - i : i) / (n - 1)) * w
    return `${i ? "L" : "M"}${x.toFixed(1)},${(h - (v / max) * h).toFixed(1)}`
  }).join(" ")
}

function PageHead({ icon: I, title, chips }: { icon: typeof Grid; title: string; chips: React.ReactNode }) {
  return (
    <div className="nx-head">
      <span className="nx-hic"><I size={20} /></span>
      <div><h4>{title}</h4><div className="nx-chips">{chips}</div></div>
      <span className="nx-line" />
    </div>
  )
}

export function Mockup({ t, rtl }: { t: Dict; rtl: boolean }) {
  const m = t.mock
  const W = 640, H = 190, MAX = 90
  const sales = path(SALES, W, H, MAX, rtl)
  const area = `${sales} L${rtl ? 0 : W},${H} L${rtl ? W : 0},${H} Z`
  const companyChips = <><span>{m.company}</span><span>{m.branch}</span><em>{m.date}</em></>

  const home = (
    <>
      <PageHead icon={Grid} title={m.home} chips={companyChips} />
      <div className="nx-kpis">
        {m.kpis.map((k, i) => {
          const { ic: I, bg } = KPI_TONES[i]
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
                  <svg viewBox="0 0 200 34" preserveAspectRatio="none" className="nx-spark"><path d={path(SPARKS[i], 200, 30, 15, rtl)} /></svg>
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
          <div className="nx-dates">{m.dates.map((d) => <span key={d}>{d}</span>)}</div>
        </div>
        <div className="nx-card nx-sum">
          <div className="nx-card-h"><b><Ledger size={15} />{m.summary}</b></div>
          {m.sumRows.map(([l, v], i) => <div key={l} className={`nx-sum-row${i === 1 ? " neg" : i === 2 ? " pos" : ""}`}><span>{l}</span><b dir="ltr">{v}</b></div>)}
        </div>
      </div>
    </>
  )

  const invoice = (
    <>
      <PageHead icon={Doc} title={m.slides[1].tab} chips={<><span>{m.inv.fields[0][1]}</span><span>{m.branch}</span></>} />
      <div className="nx-card nx-inv-fields">
        {m.inv.fields.map(([l, v]) => <label key={l}><small>{l}</small><span>{v}</span></label>)}
      </div>
      <div className="nx-card nx-grow">
        <table className="nx-table">
          <thead><tr>{m.inv.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {m.inv.rows.map((r, i) => <tr key={r[0]}><td>{i + 1}</td>{r.map((c, j) => <td key={j} dir={j >= 2 ? "ltr" : undefined}>{c}</td>)}</tr>)}
            <tr className="nx-empty"><td>{m.inv.rows.length + 1}</td><td colSpan={6} /></tr>
          </tbody>
        </table>
        <div className="nx-inv-foot">
          <div className="nx-actions">{m.inv.actions.map((a, i) => <span key={a} className={i === 0 ? "pri" : ""}>{a}</span>)}</div>
          <div className="nx-totals">{m.inv.totals.map(([l, v], i) => <div key={l} className={i === m.inv.totals.length - 1 ? "net" : ""}><span>{l}</span><b dir="ltr">{v}</b></div>)}</div>
        </div>
      </div>
    </>
  )

  const cashier = (
    <div className="nx-pos">
      <div className="nx-pos-main">
        <div className="nx-pos-scan"><Search size={14} />{m.pos.scan}</div>
        <div className="nx-pos-cats">{m.pos.cats.map((c, i) => <span key={c} className={i === 0 ? "on" : ""}>{c}</span>)}</div>
        <div className="nx-pos-grid">
          {m.pos.items.map(([name, price], i) => (
            <div key={name} className="nx-tile"><i style={{ background: `${TILE_COLORS[i]}22`, color: TILE_COLORS[i] }}>{name.slice(0, 1)}</i><b>{name}</b><small dir="ltr">{price}</small></div>
          ))}
        </div>
      </div>
      <div className="nx-card nx-cart">
        <div className="nx-card-h"><b><Register size={15} />{m.pos.cart}</b></div>
        {m.pos.lines.map(([name, qty, total]) => <div key={name} className="nx-line-item"><span><b>{name}</b><small>× {qty}</small></span><b dir="ltr">{total}</b></div>)}
        <div className="nx-cart-total"><span>{m.pos.total}</span><b dir="ltr">{m.pos.totalV}</b></div>
        <div className="nx-pay">{m.pos.pay.map((p, i) => <span key={p} className={i === 0 ? "pri" : ""}>{p}</span>)}</div>
      </div>
    </div>
  )

  const statement = (
    <>
      <PageHead icon={Ledger} title={m.slides[3].tab} chips={<><span>{m.stmt.account}</span><em>{m.stmt.period}</em></>} />
      <div className="nx-card nx-grow">
        <table className="nx-table nx-stmt">
          <thead><tr>{m.stmt.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {m.stmt.rows.map((r) => <tr key={r[1]}>{r.map((c, j) => <td key={j} dir={j !== 1 ? "ltr" : undefined} className={j === 2 && c ? "dr" : j === 3 && c ? "cr" : ""}>{c}</td>)}</tr>)}
          </tbody>
        </table>
        <div className="nx-stmt-sums">{m.stmt.sums.map(([l, v], i) => <div key={l} className={i === 2 ? "bal" : ""}><small>{l}</small><b dir="ltr">{v}</b></div>)}</div>
      </div>
    </>
  )

  const pages = [home, invoice, cashier, statement]
  return (
    <div className="mock-wrap">
      <Slides captions={m.slides.map((s) => s.caption)} prev={m.prev} next={m.next} rtl={rtl}>
        <div className="nx" aria-hidden="true">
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
                const slide = SLIDE_MENU.indexOf(i)
                return (
                  <span key={label} data-m={slide >= 0 ? slide : undefined}>
                    <em style={{ color, background: `${color}14` }}><I size={14} /></em>{label}{count && <u>{count}</u>}
                  </span>
                )
              })}
            </nav>
            <div className="nx-online"><i />{m.online}<span>Noon ERP</span></div>
          </aside>

          <div className="nx-app">
            <header className="nx-top">
              <span className="nx-apps"><Grid size={14} />{m.apps}</span>
              <Menu size={18} />
              <b className="nx-crumb">{m.slides.map((s, i) => <span key={s.tab} className="sw" data-s={i}>{s.tab}</span>)}</b>
              <span className="nx-search"><Search size={14} />{m.search}<kbd>Ctrl K</kbd></span>
              <span className="nx-branch">{m.branch}</span>
              <span className="nx-icons"><Bell size={16} /><i>1</i></span>
              <span className="nx-user"><b>{m.user}</b><span className="nx-av" /></span>
            </header>
            <div className="nx-tabs">
              {m.slides.map((s, i) => { const I = SLIDE_ICONS[i]; return <span key={s.tab} className="sw" data-s={i}><i /><I size={12} />{s.tab}</span> })}
            </div>
            <div className="nx-pages">
              {pages.map((p, i) => <div key={i} className="nx-page nx-slide" data-s={i}>{p}</div>)}
            </div>
          </div>
        </div>
      </Slides>
    </div>
  )
}
