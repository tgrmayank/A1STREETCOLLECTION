import { useInView } from './Decor'

/* A band after every section with its own New Year story. Reserved height: nothing is ever covered.
   Animations only run while the band is on screen. */

const Ground = () => <><path d="M-1400 150V132H1500V150Z" fill="#0b1235" /><path d="M-1400 132H1500" stroke="#f2c14e" strokeWidth="2" opacity=".55" /></>

/* Father Time (2026) - old, grey beard, hourglass, cane */
const OldYear = () => (
  <g>
    <ellipse cx="40" cy="141" rx="24" ry="4" fill="#000" opacity=".25" />
    <rect x="22" y="124" width="14" height="14" rx="4" fill="#2a2440" /><rect x="44" y="124" width="14" height="14" rx="4" fill="#2a2440" />
    <path d="M12 128c0-34 8-60 28-60s28 26 28 60z" fill="#56608f" />
    <g transform="translate(40 92) rotate(-24)"><rect x="-34" y="-8" width="68" height="16" fill="#c9cde0" /><text x="0" y="5" textAnchor="middle" className="ny-sash" fill="#2a2440">2026</text></g>
    <path d="M60 78c10 6 16 16 14 30" stroke="#56608f" strokeWidth="11" strokeLinecap="round" fill="none" /><path d="M76 108v30" stroke="#8a6a3a" strokeWidth="4" strokeLinecap="round" /><path d="M76 108c0-8 10-8 10 0" stroke="#8a6a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M20 80c-8 6-12 14-10 24" stroke="#56608f" strokeWidth="11" strokeLinecap="round" fill="none" />
    <g transform="translate(6 104)"><path d="M-6-8h12l-5 8 5 8h-12l5-8z" fill="#f2c14e" stroke="#a97c1c" strokeWidth="1" /><rect x="-8" y="-10" width="16" height="3" fill="#8a6a3a" /><rect x="-8" y="7" width="16" height="3" fill="#8a6a3a" /></g>
    <circle cx="40" cy="50" r="15" fill="#f1cfb0" />
    <path d="M24 52c0 26 8 40 16 40s16-14 16-40c-8 8-24 8-32 0z" fill="#dfe3ee" /><path d="M31 56c6 4 12 4 18 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M32 44l6 1M42 45l6-1" stroke="#9aa0b8" strokeWidth="2.500" strokeLinecap="round" /><circle cx="35" cy="48" r="1.700" fill="#2b2140" /><circle cx="45" cy="48" r="1.700" fill="#2b2140" /><circle cx="40" cy="53" r="3" fill="#e8a58f" />
    <path d="M22 44c0-16 8-24 18-24s18 8 18 24c-6-6-30-6-36 0z" fill="#3b4272" /><path d="M24 40c8-4 24-4 32 0" stroke="#c9cde0" strokeWidth="3" fill="none" />
  </g>
)
/* Baby New Year (2027) */
const NewYear = () => (
  <g>
    <ellipse cx="40" cy="141" rx="22" ry="4" fill="#000" opacity=".25" />
    <ellipse cx="29" cy="134" rx="8" ry="5" fill="#f6cfae" /><ellipse cx="51" cy="134" rx="8" ry="5" fill="#f6cfae" />
    <path d="M22 112c0-10 8-14 18-14s18 4 18 14c0 12-8 18-18 18s-18-6-18-18z" fill="#fff" stroke="#e4e1ee" strokeWidth="1.500" />
    <path d="M26 92c-6 6-8 14-6 20" stroke="#f6cfae" strokeWidth="9" strokeLinecap="round" fill="none" />
    <g className="ny-wavearm"><path d="M54 92c8-6 12-14 12-24" stroke="#f6cfae" strokeWidth="9" strokeLinecap="round" fill="none" /><circle cx="66" cy="66" r="6" fill="#f6cfae" /></g>
    <path d="M26 96c0-8 6-12 14-12s14 4 14 12z" fill="#f6cfae" />
    <g transform="translate(40 100) rotate(-24)"><rect x="-30" y="-7" width="60" height="14" fill="#f2c14e" /><text x="0" y="4.500" textAnchor="middle" className="ny-sash" fill="#1a1030">2027</text></g>
    <circle cx="40" cy="62" r="23" fill="#f6cfae" /><circle cx="29" cy="68" r="5" fill="#f4a89a" opacity=".6" /><circle cx="51" cy="68" r="5" fill="#f4a89a" opacity=".6" />
    <circle cx="32" cy="60" r="3.500" fill="#2b2140" /><circle cx="48" cy="60" r="3.500" fill="#2b2140" /><circle cx="33" cy="59" r="1.200" fill="#fff" /><circle cx="49" cy="59" r="1.200" fill="#fff" />
    <path d="M34 70c3 4 9 4 12 0" stroke="#c0505a" strokeWidth="2.500" strokeLinecap="round" fill="none" />
    <path d="M36 42c0-5 2-9 4-9s4 4 4 9" stroke="#8a5a2a" strokeWidth="2.500" fill="none" strokeLinecap="round" />
    <path d="M26 46L40 8l14 38z" fill="#ff4fa3" /><path d="M29 36h22M33 26h14" stroke="#ffd978" strokeWidth="3" /><circle className="ny-pom" cx="40" cy="8" r="5" fill="#ffd978" />
  </g>
)
const Burst = ({ x, y, c, d, n = 14, r = 34 }) => (
  <g transform={`translate(${x} ${y})`}><g className="ny-burst" style={{ animationDelay: d + 's' }}>
    {Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return <path key={i} d={`M${Math.cos(a) * r * 0.45} ${Math.sin(a) * r * 0.45}L${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke={c} strokeWidth="2.500" strokeLinecap="round" /> })}
    {Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + 0.2; return <circle key={'d' + i} cx={Math.cos(a) * r * 1.25} cy={Math.sin(a) * r * 1.25} r="2" fill="#fff" /> })}
  </g></g>
)
const Ball = ({ s = 16 }) => <g><circle r={s} fill="url(#nyball)" /><path d={`M${-s} 0h${s * 2}M0 ${-s}v${s * 2}M${-s * 0.7} ${-s * 0.7}l${s * 1.4} ${s * 1.4}M${s * 0.7} ${-s * 0.7}l${-s * 1.4} ${s * 1.4}`} stroke="#fff" strokeWidth=".8" opacity=".5" /></g>
const Defs = () => <defs><radialGradient id="nyball" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#c8d0ea" /><stop offset="1" stopColor="#5a6490" /></radialGradient><linearGradient id="nybeam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><linearGradient id="nychamp" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#e0a52c" /></linearGradient></defs>

/* 0: the old year walks away, the baby new year arrives */
const Change = () => (
  <>
    <Ground />
    <g className="ny-walk"><g className="ny-old"><g transform="translate(120 4)"><OldYear /></g></g></g>
    <g className="ny-new"><g transform="translate(400 4)"><NewYear /></g></g>
    <text className="ny-big a" x="300" y="50" textAnchor="middle">2026</text><text className="ny-big b" x="300" y="50" textAnchor="middle">2027</text>
  </>
)
/* 1: clock races to midnight, then burst */
const Clock = () => (
  <>
    <Ground />
    <g transform="translate(320 70)">
      <circle r="56" fill="#0f1745" stroke="#f2c14e" strokeWidth="4" /><circle r="48" fill="none" stroke="#f2c14e" strokeWidth="1" opacity=".5" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0-46v-7" stroke="#ffd978" strokeWidth={i % 3 ? 2 : 4} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <path d="M0 0V-30" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <g className="ny-min"><path d="M0 8V-42" stroke="#ffd978" strokeWidth="3.500" strokeLinecap="round" /></g>
      <circle r="5" fill="#ff4fa3" />
      <g className="ny-ring"><circle r="60" fill="none" stroke="#ffd978" strokeWidth="3" /><circle r="46" fill="none" stroke="#ff4fa3" strokeWidth="2" /></g>
    </g>
    <g className="ny-pop"><text x="320" y="146" textAnchor="middle" className="ny-say">Happy New Year!</text></g>
    {[[170, '#ff4fa3'], [210, '#4fd8ff'], [440, '#ffd978'], [480, '#9bff6b'], [140, '#ffd978'], [510, '#ff4fa3']].map(([x, c], i) => <rect key={i} className="ny-fall" style={{ animationDelay: i * 0.18 + 's' }} x={x} y="20" width="7" height="12" fill={c} />)}
  </>
)
/* 2: champagne toast */
const Glass = ({ side }) => (
  <g className={'ny-glass ' + side}>
    <path d="M-14-60h28l-3 52c0 8-4 12-11 12s-11-4-11-12z" fill="#ffffff22" stroke="#e8eeff" strokeWidth="2" />
    <path d="M-12-36h24l-1.600 28c0 6-3 10-10 10s-10-4-10-10z" fill="url(#nychamp)" />
    <path d="M0 4v26M-14 32h28" stroke="#e8eeff" strokeWidth="3" strokeLinecap="round" />
    {[[-5, 0], [3, 1], [-1, 2]].map(([x, d], i) => <circle key={i} className="ny-bub" style={{ animationDelay: d * 0.5 + 's' }} cx={x} cy="-6" r="2" fill="#fff" />)}
  </g>
)
const Toast = () => (
  <>
    <Ground />
    <path d="M0 0" />
    <g transform="translate(290 108)"><Glass side="l" /></g><g transform="translate(350 108)"><Glass side="r" /></g>
    <g className="ny-clink"><g transform="translate(320 54)"><path d="M0-18v36M-18 0h36M-12-12l24 24M12-12l-24 24" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><circle r="5" fill="#ffd978" /></g></g>
    <g className="ny-pop"><rect x="372" y="14" width="96" height="34" rx="17" fill="#fff" /><path d="M380 44l-8 14 18-10z" fill="#fff" /><text x="420" y="37" textAnchor="middle" className="ny-say s">Cheers!</text></g>
    <g className="ny-pop d2"><rect x="176" y="22" width="86" height="30" rx="15" fill="#ffd978" /><text x="219" y="43" textAnchor="middle" className="ny-say s2">2027!</text></g>
  </>
)
/* 3: rockets and fireworks over the city */
const Fire = () => (
  <>
    <Ground />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 48 - 20} y={132 - (22 + ((i * 29) % 38))} width="30" height={22 + ((i * 29) % 38)} fill="#070b22" />)}
    {Array.from({ length: 14 }, (_, i) => <rect key={'w' + i} className="ny-win" style={{ animationDelay: (i % 5) * 0.4 + 's' }} x={i * 48 - 12} y={132 - (22 + ((i * 29) % 38)) + 8} width="5" height="6" fill="#ffd978" />)}
    <Burst x={140} y={52} c="#ff4fa3" d={0} /><Burst x={320} y={40} c="#ffd978" d={1.2} n={18} r={42} /><Burst x={500} y={58} c="#4fd8ff" d={2.4} />
    {[[140, 0], [320, 1.2], [500, 2.4]].map(([x, d], i) => <rect key={i} className="ny-rocket" style={{ animationDelay: d - 0.5 + 's' }} x={x - 1.500} y="60" width="3" height="16" rx="1.500" fill="#ffe9a0" />)}
  </>
)
/* 4: balloons spell 2027 and float up */
const Balloons = () => (
  <>
    <Ground />
    {[['2', 230, '#ffd978'], ['0', 285, '#ff4fa3'], ['2', 340, '#4fd8ff'], ['7', 395, '#9bff6b']].map(([t, x, c], i) => (
      <g key={i} transform={`translate(${x} 0)`}><g className="ny-up4" style={{ animationDelay: i * 0.18 + 's' }}>
        <path d="M0 108c-6 10 6 18 0 30" stroke="#ffffff88" strokeWidth="1.500" fill="none" />
        <ellipse cx="0" cy="78" rx="22" ry="27" fill={c} /><ellipse cx="-8" cy="66" rx="5" ry="8" fill="#fff" opacity=".45" /><path d="M-4 105l4 6 4-6z" fill={c} />
        <text x="0" y="88" textAnchor="middle" className="ny-bal">{t}</text>
      </g></g>
    ))}
    {[[90, '#ff4fa3', 0], [140, '#4fd8ff', 2.2], [500, '#ffd978', 1.1], [560, '#9bff6b', 3.3], [60, '#b388ff', 4.4], [600, '#ff9f43', 5.5]].map(([x, c, d], i) => (
      <g key={i} transform={`translate(${x} 0)`}><g className="ny-rise" style={{ animationDelay: d + 's' }}><path d="M0 40c-4 8 4 14 0 26" stroke="#ffffff77" strokeWidth="1.200" fill="none" /><ellipse cx="0" cy="26" rx="13" ry="16" fill={c} /><ellipse cx="-4" cy="20" rx="3" ry="5" fill="#fff" opacity=".45" /></g></g>
    ))}
  </>
)
/* 5: the New Year ball drops while the numbers count down */
const Drop = () => (
  <>
    <Ground />
    <rect x="316" y="4" width="8" height="128" fill="#2a3470" /><rect x="312" y="2" width="16" height="6" fill="#f2c14e" />
    <g transform="translate(320 26)"><g className="ny-ball"><Ball s={17} /></g></g>
    <g className="ny-ring2"><circle cx="320" cy="124" r="40" fill="none" stroke="#ffd978" strokeWidth="3" /></g>
    {[5, 4, 3, 2, 1].map((n, i) => <text key={n} className="ny-dig" style={{ animationDelay: i + 's' }} x="440" y="104">{n}</text>)}
    <text className="ny-dig fin" x="440" y="104">2027</text>
    <text className="ny-dig2" x="200" y="104">{'🎉'}</text>
    {[200, 250, 380, 520, 560, 150].map((x, i) => <rect key={i} className="ny-fall late" style={{ animationDelay: i * 0.12 + 's' }} x={x} y="10" width="6" height="11" fill={['#ff4fa3', '#4fd8ff', '#ffd978', '#9bff6b'][i % 4]} />)}
  </>
)
/* 6: disco party */
const DiscoScene = () => (
  <>
    <Ground />
    <path d="M320 12L250 132H390z" fill="url(#nybeam)" className="ny-beam a" /><path d="M320 12L180 132H260z" fill="url(#nybeam)" className="ny-beam b" /><path d="M320 12L380 132H470z" fill="url(#nybeam)" className="ny-beam c" />
    <path d="M320 0V16" stroke="#aab3d8" strokeWidth="2" /><g transform="translate(320 34)"><g className="ny-spin"><Ball s={20} /></g></g>
    {Array.from({ length: 8 }, (_, i) => <rect key={i} className="ny-tile" style={{ animationDelay: (i % 4) * 0.25 + 's', fill: ['#ff4fa3', '#4fd8ff', '#ffd978', '#9bff6b'][i % 4] }} x={160 + i * 40} y="132" width="38" height="14" />)}
    {[[120, '#ff4fa3'], [520, '#4fd8ff']].map(([x, c], i) => (
      <g key={i} transform={`translate(${x} 128)`}><path d="M-10 0l10-34 10 34z" fill="#f2c14e" /><path d="M-10 0h20" stroke="#a97c1c" strokeWidth="2" />
        <g className="ny-stream" style={{ animationDelay: i * 0.6 + 's' }}><path d={i ? 'M0-34c-30-8-50-30-70-20' : 'M0-34c30-8 50-30 70-20'} stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="2 7" /><path d={i ? 'M0-34c-20-30-34-52-44-60' : 'M0-34c20-30 34-52 44-60'} stroke="#ffd978" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="2 7" /></g></g>
    ))}
  </>
)

const SCENES = [Change, Clock, Toast, Fire, Balloons, Drop, DiscoScene]

export default function Band({ i = 0 }) {
  const [ref, on] = useInView()
  const k = i % SCENES.length, Scene = SCENES[k]
  return (
    <div ref={ref} className={'ny-band s' + k + (on ? ' in' : '')} aria-hidden="true">
      <svg viewBox="0 0 640 150" preserveAspectRatio="xMidYMax meet"><Defs /><Scene /></svg>
      <b className="t1" /><b className="t2" /><b className="t3" />
    </div>
  )
}
