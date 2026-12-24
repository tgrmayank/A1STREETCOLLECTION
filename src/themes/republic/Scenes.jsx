import { useInView } from './Decor'

/* A band after every section with its own Republic Day story (flag hoisting, India Gate, parade, Ashoka Chakra, fly-past, balloons and doves, the Constitution).
   Reserved height: nothing is ever covered. Animations only run while the band is on screen. */

const SP = Array.from({ length: 24 }, (_, i) => i * 15)
const Ground = () => <><path d="M-1400 150V134H1500V150Z" fill="#0f7a0a" /><path d="M-1400 134H1500" stroke="#ff9933" strokeWidth="2.500" /><path d="M-1400 138H1500" stroke="#fff" strokeWidth="1.500" opacity=".85" /></>
const Defs = () => (
  <defs>
    <radialGradient id="rpsun" cx=".5" cy=".5"><stop offset="0" stopColor="#fff6c8" /><stop offset=".55" stopColor="#ffc15a" /><stop offset="1" stopColor="#ff8a1f" /></radialGradient>
    <radialGradient id="rpglow" cx=".5" cy=".5"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    <linearGradient id="rppole" x1="0" x2="1"><stop offset="0" stopColor="#8d96a8" /><stop offset=".5" stopColor="#f2f4f8" /><stop offset="1" stopColor="#8d96a8" /></linearGradient>
    <linearGradient id="rpfire" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#e0561b" /><stop offset=".55" stopColor="#ff9933" /><stop offset="1" stopColor="#fff2a0" /></linearGradient>
    <linearGradient id="rpfade2" x1="0" x2="1"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
    <mask id="rptm2" maskUnits="userSpaceOnUse" x="-200" y="-12" width="200" height="24"><rect x="-200" y="-12" width="200" height="24" fill="url(#rpfade2)" /></mask>
  </defs>
)
const Bubble = ({ x, y, w, h = 34, t, tail, d = 0 }) => (
  <g className="rp-pop" style={{ animationDelay: d + 's' }}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#fff" stroke="#ff9933" strokeWidth="2" />
    <path d={tail} fill="#fff" stroke="#ff9933" strokeWidth="2" strokeLinejoin="round" />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx={(h - 6) / 2} fill="#fff" />
    <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" textLength={w - 30} lengthAdjust="spacingAndGlyphs" className="rp-say">{t}</text>
  </g>
)
/* small Ashoka Chakra */
const Ck = ({ r = 10, sw = 0.8 }) => (
  <g fill="none" stroke="#000080">
    <circle r={r} strokeWidth={sw * 1.5} /><circle r={r * 0.14} fill="#000080" strokeWidth="0" />
    {SP.map((a) => <path key={a} d={`M0-${r * 0.2}V-${r * 0.92}`} transform={`rotate(${a})`} strokeWidth={sw} />)}
  </g>
)
/* a tricolour flag, top-left corner at (0,0). Each stripe flaps a little differently. */
const FlagG = ({ w = 120, h = 80, ck = 10 }) => (
  <g>
    <g className="rp-flap"><rect width={w} height={h / 3 + 0.4} fill="#ff9933" /></g>
    <g className="rp-flap b"><rect y={h / 3} width={w} height={h / 3 + 0.4} fill="#fff" stroke="#000080" strokeOpacity=".18" strokeWidth=".6" /><g transform={`translate(${w / 2} ${h / 2})`}><g className="rp-spin"><Ck r={ck} /></g></g></g>
    <g className="rp-flap c"><rect y={(h * 2) / 3} width={w} height={h / 3} fill="#138808" /></g>
  </g>
)
const Tr = ({ x, s = 1 }) => <g transform={`translate(${x} 134) scale(${s})`}><rect x="-2" y="-18" width="4" height="18" fill="#0b4a07" /><circle cy="-30" r="15" fill="#0f6b0a" /><circle cx="-8" cy="-24" r="9" fill="#14900c" opacity=".9" /></g>
const Person = ({ x, h = 24, flip, d = 0 }) => (
  <g transform={`translate(${x} 134)${flip ? ' scale(-1 1)' : ''}`}>
    <rect x="-4.500" y={-h} width="9" height={h} rx="3" fill="#1b2a6b" /><circle cy={-h - 5} r="4.600" fill="#c58a62" /><path d={`M-4.600 ${-h - 6}a4.600 4.600 0 0 1 9.200 0z`} fill="#2b1a14" />
    <path className="rp-arm" style={{ animationDelay: d + 's' }} d={`M4 ${-h + 4}L10 ${-h - 7}`} stroke="#1b2a6b" strokeWidth="3.200" strokeLinecap="round" />
  </g>
)
const Bird = ({ y, d }) => <g transform={`translate(0 ${y})`}><g className="rp-bird" style={{ animationDelay: d + 's' }}><path d="M0 0q5-7 10 0q5-7 10 0" fill="none" stroke="#1b2a6b" strokeWidth="2" strokeLinecap="round" /></g></g>

/* 0: the flag is hoisted, the crowd salutes */
const Hoist = () => (
  <>
    {[88, 116, 142, 168, 474, 500, 526, 552].map((x, i) => <Person key={x} x={x} h={22 + ((i * 5) % 9)} flip={x > 320} d={(i % 4) * 0.2} />)}
    <rect x="316" y="14" width="5" height="120" fill="url(#rppole)" /><circle cx="318.500" cy="11" r="5" fill="#f0b429" stroke="#b7791f" />
    <g transform="translate(321 18)"><FlagG w={124} h={84} ck={11} /></g>
    <Ground />
    <Bubble x={150} y={10} w={120} t="Jai Hind!" tail="M236 44l-6 16 18-14z" />
    <text x="510" y="62" textAnchor="middle" className="rp-dev">जय हिन्द</text>
  </>
)
/* 1: dawn behind India Gate, tricolour lights */
const GateScene = () => (
  <>
    <g transform="translate(320 120)"><g className="rp-rays">{Array.from({ length: 18 }, (_, i) => <path key={i} d="M-5-62L0-88L5-62Z" fill="#ffb15e" opacity=".8" transform={`rotate(${i * 20})`} />)}</g></g>
    <circle cx="320" cy="120" r="54" fill="url(#rpsun)" />
    {[0, 1, 2].map((i) => <Bird key={i} y={[34, 20, 50][i]} d={i * 1.4} />)}
    {[70, 106, 142, 178].map((x, i) => <Tr key={x} x={x} s={0.9 - i * 0.08} />)}{[570, 534, 498, 462].map((x, i) => <Tr key={x} x={x} s={0.9 - i * 0.08} />)}
    <g transform="translate(320 134)">
      <rect x="-52" y="-12" width="104" height="12" fill="#1b2d6a" /><rect x="-44" y="-70" width="88" height="60" fill="#24387f" />
      <path d="M-15-12V-40Q0-62 15-40V-12Z" fill="#081554" />
      <rect x="-48" y="-78" width="96" height="9" fill="#1b2d6a" /><rect x="-36" y="-86" width="72" height="9" fill="#24387f" /><rect x="-26" y="-92" width="52" height="7" fill="#1b2d6a" />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} className="rp-lit" style={{ animationDelay: (i % 3) * 0.4 + 's' }} cx={-40 + i * 10} cy="-74" r="2.200" fill={['#ff9933', '#ffffff', '#2fd02a'][i % 3]} />)}
      {[-7, 0, 7].map((x, i) => <path key={i} className="rp-fl" style={{ animationDelay: i * 0.18 + 's' }} d={`M${x} -12C${x - 5}-18 ${x - 4}-24 ${x}-30C${x + 4}-24 ${x + 5}-18 ${x}-12Z`} fill="url(#rpfire)" />)}
    </g>
    <Ground />
    <text x="130" y="70" textAnchor="middle" className="rp-say big">Republic Day</text>
    <text x="512" y="66" textAnchor="middle" className="rp-dev">२६ जनवरी</text>
  </>
)
/* 2: the parade marches past */
const Soldier = ({ x, d = 0 }) => (
  <g transform={`translate(${x} 0)`}><g className="rp-bob" style={{ animationDelay: d + 's' }}>
    <g className="rp-leg"><rect x="-5.500" y="-17" width="5" height="17" fill="#2d3b1c" /></g><g className="rp-leg b"><rect x=".5" y="-17" width="5" height="17" fill="#2d3b1c" /></g>
    <rect x="-7.500" y="-37" width="15" height="21" rx="3" fill="#4a6330" /><rect x="-7.500" y="-25" width="15" height="3" fill="#2d3b1c" /><rect x="-2" y="-37" width="4" height="21" fill="#ffd978" opacity=".55" />
    <circle cy="-43" r="5.400" fill="#d9a07a" /><path d="M-6.500-44a6.500 6.500 0 0 1 13 0z" fill="#b3262f" />
    <path d="M9-34V-60" stroke="#1a1a1a" strokeWidth="2.200" strokeLinecap="round" /><path d="M9-60h3" stroke="#c9d3e6" strokeWidth="2" />
  </g></g>
)
const Parade = () => (
  <>
    <Bubble x={186} y={8} w={268} h={36} t="Salute to our Heroes!" tail="M300 42l-6 14 16-12z" />
    <g transform="translate(0 134)"><g className="rp-pass">
      <g transform="translate(14 0)"><rect x="0" y="-74" width="2.500" height="74" fill="#6b4a2a" /><g transform="translate(2.500 -74)"><FlagG w={46} h={30} ck={4.500} /></g></g>
      {[56, 98, 140, 182, 224].map((x, i) => <Soldier key={x} x={x} d={(i % 2) * 0.28} />)}
    </g></g>
    {[70, 150, 250, 400, 500, 580].map((x, i) => <Tr key={x} x={x} s={0.6 + (i % 3) * 0.08} />)}
    <Ground />
  </>
)
/* 3: the Ashoka Chakra turns over waves of saffron, white and green */
const wave = (y, amp = 7) => { let d = `M-1280 ${y}Q-1260 ${y - amp} -1240 ${y}`; for (let i = 0; i < 80; i++) d += `T${-1200 + i * 40} ${y}`; return d }
const ChakraScene = () => (
  <>
    <circle className="rp-glow" cx="320" cy="56" r="86" fill="url(#rpglow)" />
    {[[250, 30, 0], [392, 22, 0.6], [200, 74, 1.1], [446, 76, 0.3], [286, 92, 1.5], [356, 94, 0.9]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y})`}><path className="rp-twk" style={{ animationDelay: d + 's' }} d="M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z" fill={['#ff9933', '#138808', '#000080'][i % 3]} /></g>)}
    <g transform="translate(320 54)"><g className="rp-spin slow"><circle r="48" fill="#fff" stroke="#000080" strokeWidth="3.500" />
      {SP.map((a) => <path key={a} d="M0-7V-44" stroke="#000080" strokeWidth="1.900" strokeLinecap="round" transform={`rotate(${a})`} />)}
      {SP.map((a) => <circle key={'d' + a} cx="0" cy="-41" r="2.300" fill="#000080" transform={`rotate(${a + 7.5})`} />)}<circle r="6" fill="#000080" /></g></g>
    <rect x="-1400" y="106" width="2900" height="50" fill="#138808" />
    {[['#ff9933', 112], ['#ffffff', 127], ['#138808', 142]].map(([c, y], i) => (
      <g key={i}><g className="rp-wvx" style={{ animationDelay: -i * 0.9 + 's' }}><path d={wave(y)} fill="none" stroke={c === '#ffffff' ? '#b9c3e0' : 'rgba(0,0,0,.18)'} strokeWidth="16.500" strokeLinecap="round" /><path d={wave(y)} fill="none" stroke={c} strokeWidth="14.500" strokeLinecap="round" /></g></g>
    ))}
    <text x="126" y="64" textAnchor="middle" className="rp-say big">Vande</text><text x="514" y="64" textAnchor="middle" className="rp-say big">Mataram</text>
  </>
)
/* 4: fly-past with tricolour smoke */
const Jet = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g mask="url(#rptm2)"><rect x="-190" y="-5" width="190" height="3.400" fill="#ff9933" /><rect x="-190" y="-1.600" width="190" height="3.400" fill="#ffffff" /><rect x="-190" y="1.800" width="190" height="3.400" fill="#138808" /></g>
    <path d="M8-2L-8-20H-13L-6-2ZM8 2L-8 20H-13L-6 2Z" fill="#cfd8ea" stroke="#6f80a8" strokeWidth=".8" />
    <path d="M26 0L10-3H-12L-22-1.500V1.500L-12 3H10Z" fill="#e6ecf6" stroke="#6f80a8" strokeWidth=".8" />
    <path d="M-16-1.500L-23-8H-25L-21 0L-25 8H-23L-16 1.500Z" fill="#b8c4dc" /><ellipse cx="13" cy="0" rx="5" ry="1.800" fill="#3f86d8" />
  </g>
)
const Fly = () => (
  <>
    <Bubble x={440} y={104 - 92} w={150} h={34} t="Fly Past!" tail="M470 44l-4 14 16-12z" />
    <g transform="translate(0 66)"><g className="rp-jets"><Jet /><Jet x={-36} y={-24} s={0.82} /><Jet x={-36} y={24} s={0.82} /></g></g>
    {[60, 120, 200, 440, 520, 590].map((x, i) => <Tr key={x} x={x} s={0.55 + (i % 3) * 0.1} />)}
    <Ground />
  </>
)
/* 5: tricolour balloons and doves of peace */
const Dove = ({ y, d = 0, s = 1 }) => (
  <g transform={`translate(0 ${y}) scale(${s})`}><g className="rp-dove" style={{ animationDelay: d + 's' }}>
    <path d="M-10 0Q-2 -5 8 -2L14-4L11 1Q4 5-6 3L-14 6L-11 1Z" fill="#fff" stroke="#8fa3d8" strokeWidth="1" /><circle cx="10" cy="-4" r="3" fill="#fff" stroke="#8fa3d8" strokeWidth="1" /><path d="M13-4l4 .8-4 1z" fill="#ff9933" />
    <path className="rp-wing" d="M-2 -1Q-8 -18 6 -17Q2 -8 4 -1Z" fill="#fff" stroke="#8fa3d8" strokeWidth="1" />
  </g></g>
)
const Balloons = () => (
  <>
    <Bubble x={246} y={6} w={170} h={32} t="Hum Sab Ek Hain!" tail="M330 36l-4 12 14-10z" />
    {[[80, '#ff9933', 0], [160, '#ffffff', 0.5], [236, '#138808', 1], [404, '#ff9933', 0.7], [486, '#ffffff', 0.2], [560, '#138808', 1.2]].map(([x, c, d], i) => (
      <g key={i}><g className="rp-bobb" style={{ animationDelay: d + 's' }}>
        <path d={`M${x} ${y0(i) + 21}Q${x + (i % 2 ? 9 : -9)} ${y0(i) + 56} ${x + 3} 134`} stroke="#5b6b8f" strokeWidth="1" fill="none" />
        <ellipse cx={x} cy={y0(i)} rx="15" ry="19" fill={c} stroke={c === '#ffffff' ? '#9aa7d6' : 'rgba(0,0,0,.18)'} strokeWidth="1.200" /><ellipse cx={x - 5} cy={y0(i) - 7} rx="3.500" ry="6" fill="#fff" opacity=".65" transform={`rotate(20 ${x - 5} ${y0(i) - 7})`} />
        <path d={`M${x - 3} ${y0(i) + 19}L${x} ${y0(i) + 24}L${x + 3} ${y0(i) + 19}Z`} fill={c === '#ffffff' ? '#9aa7d6' : c} />
      </g></g>
    ))}
    <g className="rp-cross"><Dove y={34} /></g><g className="rp-cross b"><Dove y={62} s={0.8} d={0.3} /></g>
    {[30, 300, 620].map((x) => <Tr key={x} x={x} s={0.7} />)}
    <Ground />
  </>
)
const y0 = (i) => 58 + ((i * 17) % 22)
/* 6: the Constitution of India */
const Law = () => (
  <>
    <circle className="rp-glow" cx="320" cy="92" r="92" fill="url(#rpglow)" />
    <g transform="translate(320 96)"><g className="rp-rays slow">{Array.from({ length: 16 }, (_, i) => <path key={i} d="M-5-70L0-110L5-70Z" fill={i % 2 ? '#2fd02a' : '#ffb15e'} opacity=".55" transform={`rotate(${i * 22.5})`} />)}</g></g>
    {[[150, 1], [490, -1]].map(([x, f]) => (
      <g key={x} transform={`translate(${x} 134)`}><rect x="-1.500" y="-96" width="3" height="96" fill="#e9eefc" /><circle cy="-98" r="3.500" fill="#f0b429" /><g transform={`translate(${f > 0 ? 1.500 : -1.500} -94)${f < 0 ? ' scale(-1 1)' : ''}`}><FlagG w={44} h={29} ck={4.500} /></g></g>
    ))}
    <g transform="translate(320 134)"><g className="rp-bobb">
      <rect x="-36" y="-92" width="76" height="92" rx="3" fill="#0a1d5c" /><rect x="-38" y="-92" width="8" height="92" rx="2" fill="#061344" />
      <rect x="-28" y="-84" width="62" height="76" rx="2" fill="none" stroke="#f0c040" strokeWidth="1.200" />
      <g transform="translate(3 -62)"><g className="rp-spin slow"><Ck r="13" sw="1.2" /></g></g>
      <g transform="translate(3 -62)" stroke="#f0c040" fill="none"><circle r="13" strokeWidth="1.800" /></g>
      <text x="3" y="-36" textAnchor="middle" className="rp-book">THE CONSTITUTION</text><text x="3" y="-27" textAnchor="middle" className="rp-book">OF INDIA</text>
      <path d="M-10-18h26M-6-14h18" stroke="#f0c040" strokeWidth="1" opacity=".8" />
      <rect x="40" y="-90" width="5" height="88" fill="#f3ecd6" /><path d="M40-80h5M40-70h5M40-60h5M40-50h5M40-40h5M40-30h5M40-20h5" stroke="#cdbf94" strokeWidth=".6" />
    </g></g>
    <Ground />
    <text x="320" y="28" textAnchor="middle" className="rp-dev">हम भारत के लोग</text>
    {[[210, 40, 0], [430, 36, 0.5], [250, 100, 1], [392, 104, 1.4], [180, 70, 0.8], [462, 74, 0.2]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y})`}><path className="rp-twk" style={{ animationDelay: d + 's' }} d="M0-7L2-2L7 0L2 2L0 7L-2 2L-7 0L-2-2Z" fill="#ffd978" /></g>)}
  </>
)

const SCENES = [Hoist, GateScene, Parade, ChakraScene, Fly, Balloons, Law]

export default function Band({ i = 0 }) {
  const [ref, on] = useInView()
  const k = i % SCENES.length, Scene = SCENES[k]
  return (
    <div ref={ref} className={'rp-band s' + k + (on ? ' in' : '')} aria-hidden="true">
      <i className="cl c1" /><i className="cl c2" />
      <svg viewBox="0 0 640 150" preserveAspectRatio="xMidYMax meet"><Defs /><Scene /></svg>
    </div>
  )
}
