import type { Dict } from "@/lib/i18n"
import {
  Bell, Box, Cart, Chart, Cheque, Cross, Doc, Grid, Ledger, Menu, People, Register, Search, Sparkle, Sun, Trend, Truck, Wallet,
} from "@/components/site/Icons"
import { Slides } from "@/components/site/Slides"

// شاشات نون ERP في عرض شرائح: نسخ HTML/SVG + لقطة الكاشير الحقيقية — أرقام للعرض فقط، زخرفية (aria-hidden)
const MENU: [typeof Grid, string][] = [
  [Grid, "#1D7A46"], [Sun, "#EA580C"], [Sparkle, "#7C3AED"], [People, "#16A34A"], [Ledger, "#EA580C"], [Truck, "#2563EB"],
  [Register, "#0D9488"], [Cart, "#DC2626"], [Cheque, "#16A34A"], [Box, "#65A30D"], [Doc, "#16A34A"], [Cross, "#16A34A"],
]
/** بند القائمة النشط لكل شريحة: الرئيسية، المبيعات (القائمة والفاتورة)، نقاط البيع، القوائم والتقارير */
const SLIDE_MENU = [0, 5, 5, 6, 3]
const SLIDE_ICONS = [Grid, Doc, Doc, Register, Ledger]
/** آخر 14 يوماً في قائمة الفواتير (0 = يوم بلا مبيعات، يُرسم رمادياً)؛ الأخير = اليوم */
const LIST_BARS = [42, 0, 71, 18, 55, 0, 33, 64, 12, 0, 47, 28, 39, 100]
const KPI_TONES = [{ ic: Trend, bg: "#12A06B" }, { ic: Cart, bg: "#2F7BF6" }, { ic: Box, bg: "#9B4DF2" }, { ic: Wallet, bg: "#F0505A" }]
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

function PageHead({ icon: I, title, chips, action }: { icon: typeof Grid; title: string; chips: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="nx-head">
      <span className="nx-hic"><I size={20} /></span>
      <div><h4>{title}</h4><div className="nx-chips">{chips}</div></div>
      <span className="nx-line" />
      {action}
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
      <PageHead icon={Doc} title={m.slides[2].tab} chips={<><span>{m.inv.fields[0][1]}</span><span>{m.branch}</span></>} />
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

  const list = (
    <>
      <PageHead icon={Doc} title={m.slides[1].tab} chips={<><span>{m.list.group}</span><em>{m.list.date}</em></>}
        action={<span className="nx-add">+ <span>{m.list.add}</span><kbd>F5</kbd></span>} />
      <div className="nx-lk">
        <div className="net"><small>Σ {m.list.net}</small><b dir="ltr">{m.list.netV}</b><em>{m.list.netNote}</em></div>
        <div><small># {m.list.count}</small><b dir="ltr">{m.list.countV}</b></div>
        <div><small><Trend size={12} />{m.list.avg}</small><b dir="ltr">{m.list.avgV}</b></div>
        <div><small><Sparkle size={12} />{m.list.max}</small><b dir="ltr">{m.list.maxV}</b></div>
        <div className="bars">
          <header><small>{m.list.last}</small><b dir="ltr">{m.list.lastV}</b></header>
          <div className="nx-bars">{LIST_BARS.map((v, i) => <i key={i} className={v ? "" : "z"} style={{ height: `${Math.max(v, 8)}%` }} />)}</div>
        </div>
      </div>
      <div className="nx-lf">
        <span className="q"><Search size={13} />{m.list.search}</span>
        <span className="dt" dir="ltr">{m.list.from}<i>›</i>{m.list.to}</span>
        <span className="seg">{m.list.ranges.map((r, i) => <span key={r} className={i === 2 ? "on" : ""}>{r}</span>)}</span>
        <span className="go"><Search size={13} />{m.list.go}</span>
      </div>
      <div className="nx-lt">
        <header><b>{m.slides[1].tab}</b><u>{m.list.countV}</u><small>{m.list.hint}</small></header>
        <table>
          <thead><tr>{m.list.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {m.list.rows.map((r) => (
              <tr key={r[1]}>
                {r.map((c, j) => j === 4
                  ? <td key={j}><span className={`nx-st${r[4] === m.list.rows[2][4] ? " d" : ""}`}>{c}</span></td>
                  : <td key={j} dir={j === 0 || j === 1 || j === 6 ? "ltr" : undefined} className={j === 6 ? "amt" : undefined}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  const cashier = <img className="nx-shot" src="/screens/noon-cashier.png" alt={m.shot} width={1597} height={828} loading="lazy" />

  const statement = (
    <>
      <PageHead icon={Ledger} title={m.slides[4].tab} chips={<><span>{m.stmt.account}</span><em>{m.stmt.period}</em></>} />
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

  const pages = [home, list, invoice, cashier, statement]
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
                const slides = SLIDE_MENU.flatMap((mi, si) => (mi === i ? [si] : []))
                return (
                  <span key={label} data-m={slides.length ? slides.join(" ") : undefined}>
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
              {pages.map((p, i) => <div key={i} className={`nx-page nx-slide${p === cashier ? " nx-shotp" : ""}`} data-s={i}>{p}</div>)}
            </div>
          </div>
        </div>
      </Slides>
    </div>
  )
}
