import { useEffect, useState } from 'react'
import { useInView, Chakra, Flag, Balloon } from './Decor'

/* Top bar: the tricolour sky. A big rotating Ashoka Chakra, waving flags, a fly-past with tricolour trails, India Gate with its flame,
   a big "गणतंत्र दिवस" and a live countdown to 26 January (the date can be changed in the admin panel -> Theme). */

const pad = (n) => String(n).padStart(2, '0')
const DEF = new Date(2027, 0, 26, 0, 0, 0)
export const parseDate = (v) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || ''))
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3], 0, 0, 0) : DEF
  return isNaN(d.getTime()) ? DEF : d
}
const ord = (n) => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]) }

export function Countdown({ date }) {
  const target = parseDate(date).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => { if (!document.hidden) setNow(Date.now()) }, 1000); return () => clearInterval(t) }, [])
  if (now >= target) return <div className="rp-cd done">Happy Republic Day!</div>
  let s = Math.floor((target - now) / 1000)
  const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60
  return (
    <div className="rp-cd" aria-label="Countdown to Republic Day">
      {[[d, 'Days'], [h, 'Hours'], [m, 'Min'], [s, 'Sec']].map(([v, l]) => <div key={l}><b>{pad(v)}</b><span>{l}</span></div>)}
    </div>
  )
}

/* India Gate between two rows of trees (Kartavya Path) */
const Tree = ({ x, s }) => <g><rect x={x - 2} y={90 - s * 0.9} width="4" height={s * 0.9} fill="#0b4a07" /><circle cx={x} cy={90 - s * 1.1} r={s * 0.8} fill="#0f6b0a" /><circle cx={x - s * 0.35} cy={90 - s * 0.85} r={s * 0.5} fill="#128a0b" opacity=".9" /></g>
export function Gate() {
  const L = Array.from({ length: 9 }, (_, i) => 60 + i * 46), R = L.map((x) => 1000 - x)
  return (
    <svg className="rp-gate" viewBox="0 0 1000 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect x="0" y="86" width="1000" height="4" fill="#0b4a07" />
      <path d="M430 90L470 78H530L570 90Z" fill="#0c5a09" />
      {L.map((x, i) => <Tree key={'l' + i} x={x} s={30 - i * 1.6} />)}{R.map((x, i) => <Tree key={'r' + i} x={x} s={30 - i * 1.6} />)}
      <g transform="translate(500 90)">
        <rect x="-52" y="-12" width="104" height="12" fill="#1b2d6a" /><rect x="-44" y="-62" width="88" height="52" fill="#24387f" />
        <path d="M-15-12V-36Q0-58 15-36V-12Z" fill="#081554" />
        <rect x="-48" y="-70" width="96" height="9" fill="#1b2d6a" /><rect x="-36" y="-78" width="72" height="9" fill="#24387f" /><rect x="-26" y="-84" width="52" height="7" fill="#1b2d6a" />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} className="rp-lit" style={{ animationDelay: (i % 3) * 0.4 + 's' }} cx={-40 + i * 10} cy="-66" r="1.9" fill={['#ff9933', '#ffffff', '#2fd02a'][i % 3]} />)}
        {[-6, 0, 6].map((x, i) => <path key={i} className="rp-fl" style={{ animationDelay: i * 0.18 + 's' }} d={`M${x} -12C${x - 4}-17 ${x - 3}-21 ${x}-25C${x + 3}-21 ${x + 4}-17 ${x}-12Z`} fill="#ff9933" />)}
      </g>
    </svg>
  )
}

const Jet = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g mask="url(#rptm)"><rect x="-190" y="-5" width="190" height="3.4" fill="#ff9933" /><rect x="-190" y="-1.6" width="190" height="3.4" fill="#ffffff" /><rect x="-190" y="1.8" width="190" height="3.4" fill="#138808" /></g>
    <path d="M8-2L-8-20H-13L-6-2ZM8 2L-8 20H-13L-6 2Z" fill="#cfd8ea" stroke="#6f80a8" strokeWidth=".8" />
    <path d="M26 0L10-3H-12L-22-1.500V1.500L-12 3H10Z" fill="#e6ecf6" stroke="#6f80a8" strokeWidth=".8" />
    <path d="M-16-1.500L-23-8H-25L-21 0L-25 8H-23L-16 1.500Z" fill="#b8c4dc" /><ellipse cx="13" cy="0" rx="5" ry="1.800" fill="#3f86d8" />
  </g>
)
function Fly({ top, delay = 0, dur = 15, s = 1 }) {
  return (
    <svg className="rp-fly" style={{ top, animationDelay: delay + 's', animationDuration: dur + 's' }} viewBox="-200 -40 260 80" width={260 * s} height={80 * s} aria-hidden="true">
      <defs><linearGradient id="rpfade" x1="0" x2="1"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="rptm" maskUnits="userSpaceOnUse" x="-200" y="-12" width="200" height="24"><rect x="-200" y="-12" width="200" height="24" fill="url(#rpfade)" /></mask></defs>
      <Jet /><Jet x={-34} y={-22} s={0.8} /><Jet x={-34} y={22} s={0.8} />
    </svg>
  )
}

export default function TopBar({ date, deco = true }) {
  const [ref, on] = useInView()
  const yr = parseDate(date).getFullYear()
  return (
    <div ref={ref} className={'rp-top' + (on ? ' in' : '')} role="img" aria-label="Happy Republic Day, 26 January">
      <div className="sky">
        <Chakra className="rp-bigck" w={420} c="#000080" />
        <i className="rp-cloud a" /><i className="rp-cloud b" />
        <Fly top="10%" delay={1.2} dur={16} /><Fly top="34%" delay={8} dur={18} s={0.75} />
        {deco ? <>
          <span className="rp-fl-l"><Flag w={118} pole={190} /></span>
          <span className="rp-fl-r"><Flag w={96} pole={170} /></span>
          <Balloon s={40} c="#ff9933" style={{ left: '17%', bottom: 70 }} /><Balloon s={34} c="#ffffff" delay={0.9} style={{ left: '21%', bottom: 90 }} />
          <Balloon s={38} c="#138808" delay={0.4} style={{ right: '18%', bottom: 72 }} /><Balloon s={32} c="#ff9933" delay={1.3} style={{ right: '22.5%', bottom: 92 }} />
        </> : null}
        <div className="rp-yrs">
          <small>{ord(Math.max(1, yr - 1949))} Republic Day &bull; 26 January</small>
          <div className="ttl">गणतंत्र दिवस</div>
          <div className="hap">Happy Republic Day</div>
          <Countdown date={date} />
        </div>
        <Gate />
      </div>
      <i className="rp-edge t" /><i className="rp-edge b" />
    </div>
  )
}
