import { useEffect, useState } from 'react'
import { useInView, Disco, Balloon } from './Decor'

/* Top bar: night sky + city skyline. "2026" melts away, "2027" rises in glowing gold, and a live countdown to 1 January 2027. */
const STARS = Array.from({ length: 36 }, (_, i) => ({ x: (i * 41 + 9) % 100, y: (i * 57 + 5) % 62, s: 1 + (i % 3), d: (i % 9) * 0.32 }))
const BUILD = [[0, 46, 40], [44, 70, 30], [78, 38, 34], [116, 82, 28], [148, 54, 40], [192, 90, 26], [222, 60, 34], [260, 76, 30], [294, 44, 38], [336, 88, 28], [368, 58, 36], [408, 72, 32], [444, 50, 40], [488, 84, 26], [518, 62, 34], [556, 76, 30], [590, 48, 38], [632, 70, 32], [668, 92, 28], [700, 56, 36], [740, 74, 30], [774, 44, 40], [818, 86, 26], [848, 60, 34], [886, 72, 30], [920, 50, 38], [962, 80, 28], [994, 58, 6]]

export function Skyline() {
  return (
    <svg className="ny-city" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      {BUILD.map(([x, h, w], i) => (
        <g key={i}><rect x={x} y={100 - h} width={w} height={h} fill="#070b22" />
          {[0, 1, 2, 3, 4].map((r) => [0, 1].map((cc) => ((i * 7 + r * 3 + cc) % 4 ? null : <rect key={r + '-' + cc} className="ny-win" style={{ animationDelay: ((i + r + cc) % 6) * 0.5 + 's' }} x={x + 6 + cc * 12} y={100 - h + 8 + r * 14} width="5" height="6" fill="#ffd978" />)))}
        </g>
      ))}
    </svg>
  )
}

const pad = (n) => String(n).padStart(2, '0')
export function Countdown() {
  const target = new Date(2027, 0, 1, 0, 0, 0).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => { if (!document.hidden) setNow(Date.now()) }, 1000); return () => clearInterval(t) }, [])
  let s = Math.max(0, Math.floor((target - now) / 1000))
  if (now >= target) return <div className="ny-cd done">Happy New Year 2027!</div>
  const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60
  return (
    <div className="ny-cd" aria-label="Countdown to New Year 2027">
      {[[d, 'Days'], [h, 'Hours'], [m, 'Min'], [s, 'Sec']].map(([v, l]) => <div key={l}><b>{pad(v)}</b><span>{l}</span></div>)}
    </div>
  )
}

export default function TopBar() {
  const [ref, on] = useInView()
  return (
    <div ref={ref} className={'ny-top' + (on ? ' in' : '')} role="img" aria-label="Goodbye 2026, welcome 2027">
      <div className="sky">
        {STARS.map((s, i) => <b key={i} style={{ left: s.x + '%', top: s.y + '%', width: s.s + 'px', height: s.s + 'px', animationDelay: s.d + 's' }} />)}
        <i className="ny-moon" />
        <span className="ny-hang l"><Disco s={52} len={26} /></span><span className="ny-hang r"><Disco s={40} len={46} delay={0.7} /></span>
        <div className="ny-yrs">
          <small>Goodbye 2026 &bull; Welcome 2027</small>
          <div className="yr"><span className="old">2026</span><span className="new">2027</span><i className="flash" /></div>
          <div className="hap">Happy New Year</div>
        </div>
        <Countdown />
        <div className="ny-up l"><Balloon c="#ffd978" s={30} /></div><div className="ny-up r"><Balloon c="#4fd8ff" s={30} delay={2} /></div>
        <Skyline />
      </div>
      <i className="ny-edge t" /><i className="ny-edge b" />
    </div>
  )
}
