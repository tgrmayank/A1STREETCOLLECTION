import { useEffect, useRef, useState } from 'react'

/* animations of a block that is off screen are paused (keeps the page smooth) */
export function useInView(once = false) {
  const ref = useRef(null), [on, setOn] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    const el = ref.current; if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((e) => { const v = e[0].isIntersecting; if (v) { setOn(true); if (once) io.disconnect() } else if (!once) setOn(false) }, { rootMargin: '80px 0px 80px 0px', threshold: 0.01 })
    io.observe(el); return () => io.disconnect()
  }, [once])
  return [ref, on]
}
/* section that fades and rises when it scrolls into view */
export function Reveal({ children }) {
  const [ref, on] = useInView(true)
  return <div ref={ref} className={'rp-rv' + (on ? ' in' : '')}>{children}</div>
}

const SPOKES = Array.from({ length: 24 }, (_, i) => i * 15)

/* Ashoka Chakra: 24 spokes */
export function Chakra({ c = '#000080', w = 100, className, style }) {
  return (
    <svg viewBox="-50 -50 100 100" width={w} height={w} className={className} style={style} aria-hidden="true" fill="none" stroke={c}>
      <circle r="47" strokeWidth="3.2" /><circle r="6.5" fill={c} strokeWidth="0" />
      <g strokeWidth="1.6" strokeLinecap="round">{SPOKES.map((a) => <path key={a} d="M0-8V-44" transform={`rotate(${a})`} />)}</g>
      <g fill={c} stroke="none">{SPOKES.map((a) => <circle key={a} cx="0" cy="-41" r="2" transform={`rotate(${a + 7.5})`} />)}</g>
    </svg>
  )
}

/* the flag as an image (used by the waving flag below) */
const flagSvg = () => {
  const sp = SPOKES.map((a) => `<path d="M0 -6V-35" transform="rotate(${a})"/>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 300"><rect width="450" height="100" fill="#ff9933"/><rect y="100" width="450" height="100" fill="#fff"/><rect y="200" width="450" height="100" fill="#138808"/><g transform="translate(225 150) scale(1.1)" fill="none" stroke="#000080" stroke-width="2"><circle r="37" stroke-width="3"/><circle r="5" fill="#000080"/>${sp}</g></svg>`
}
const FLAG_URI = 'url("data:image/svg+xml,' + encodeURIComponent(flagSvg()) + '")'

/* waving tricolour: the flag is cut into thin strips that move up and down one after another (cheap, smooth) */
export function Flag({ w = 120, strips = 10, pole = 150, style }) {
  const h = (w * 2) / 3, sw = w / strips
  return (
    <div className="rp-flag" style={{ '--w': w + 'px', '--h': h + 'px', '--pole': pole + 'px', '--furi': FLAG_URI, ...style }} aria-hidden="true">
      <span className="pl" />
      <div className="cl">{Array.from({ length: strips }, (_, i) => <i key={i} style={{ width: sw + 0.7 + 'px', backgroundPosition: -(i * sw) + 'px 0', animationDelay: -i * 0.11 + 's', '--a': (i + 1) / strips }} />)}</div>
    </div>
  )
}

/* ============ flower shower (saffron, white, green petals fall softly like on parade day). Tap anywhere = a tricolour burst. ============ */
const PAL = [['#ff9933', '#e8730c'], ['#ffffff', '#8fa3d8'], ['#138808', '#0b6b05'], ['#ff9933', '#e8730c'], ['#ffffff', '#8fa3d8'], ['#1fa21a', '#0b6b05'], ['#000080', '#000080']]
const BURST = ['#ff9933', '#ffffff', '#138808', '#ffb86b', '#2fd02a']
export function SkyPetals({ on = true }) {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current
    if (!c || !on || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const x = c.getContext('2d'); if (!x) return
    let w = 0, h = 0, raf = 0, last = performance.now(), t = 0, skip = 0
    const dpr = 1, small = innerWidth < 700
    const N = small ? 9 : 18
    const ps = [], bs = []
    const mk = (top) => { const p = PAL[(Math.random() * PAL.length) | 0]; return { x0: Math.random() * w, y: top ? -20 - Math.random() * 60 : Math.random() * h, s: 5 + Math.random() * 5, vy: 22 + Math.random() * 34, ph: Math.random() * 6.28, sw: 0.6 + Math.random(), amp: 14 + Math.random() * 26, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 3, c: p[0], e: p[1] } }
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); while (ps.length < N) ps.push(mk(false)) }
    const tap = (e) => {
      if (document.hidden) return; const el = e.target
      if (el && el.closest && el.closest('a,button,input,textarea,select,label')) return
      if (bs.length > 5) bs.shift()
      const pts = Array.from({ length: small ? 22 : 32 }, (_, i) => { const a = (i / (small ? 22 : 32)) * 6.283 + Math.random() * 0.2, v = 70 + Math.random() * 110; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: BURST[i % BURST.length] } })
      bs.push({ x: e.clientX, y: e.clientY, age: 0, pts })
    }
    const tick = (now) => {
      skip = !skip; if (skip) { raf = requestAnimationFrame(tick); return } /* ~30 fps is plenty for falling petals */
      const dt = Math.min(0.08, (now - last) / 1000); last = now
      if (!document.hidden) {
        t += dt; x.clearRect(0, 0, w, h)
        for (const p of ps) {
          p.y += p.vy * dt; p.r += p.vr * dt; if (p.y > h + 20) { Object.assign(p, mk(true)); p.x0 = Math.random() * w }
          const px = p.x0 + Math.sin(t * p.sw + p.ph) * p.amp
          x.save(); x.translate(px, p.y); x.rotate(p.r); x.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * 1.5 + p.ph)))
          x.beginPath(); x.ellipse(0, 0, p.s * 0.55, p.s, 0, 0, 6.283); x.fillStyle = p.c; x.globalAlpha = 0.92; x.fill(); x.lineWidth = 0.8; x.strokeStyle = p.e; x.stroke(); x.restore()
        }
        x.globalAlpha = 1
        for (let i = bs.length - 1; i >= 0; i--) {
          const b = bs[i]; b.age += dt; const life = 1.3
          if (b.age > life) { bs.splice(i, 1); continue }
          const k = b.age / life
          for (const q of b.pts) { const px = b.x + q.vx * b.age, py = b.y + q.vy * b.age + 90 * b.age * b.age; x.globalAlpha = 1 - k; x.fillStyle = q.c; x.beginPath(); x.arc(px, py, 2.6 * (1 - k * 0.5), 0, 6.283); x.fill() }
        }
        x.globalAlpha = 1
      }
      raf = requestAnimationFrame(tick)
    }
    size(); addEventListener('resize', size); addEventListener('pointerdown', tap, { passive: true }); raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointerdown', tap) }
  }, [on])
  return <canvas ref={cv} className="rp-petals" aria-hidden="true" />
}

/* ============ tricolour bunting that sways ============ */
export function Bunting({ n = 22 }) {
  const [ref, on] = useInView()
  const COL = ['#ff9933', '#ffffff', '#138808']
  return (
    <div ref={ref} className={'rp-bunt' + (on ? ' in' : '')} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <i key={i} className={i % 3 === 1 ? 'w' : ''} style={{ left: (i / (n - 1)) * 100 + '%', top: Math.abs(Math.sin((i / (n - 1)) * Math.PI)) * 3 + 'px', animationDelay: (i % 6) * 0.16 + 's', '--c': COL[i % 3] }} />)}
    </div>
  )
}

/* ============ 3D things (pure CSS / SVG) ============ */
export function HangChakra({ s = 56, len = 40, delay = 0, style }) {
  return (
    <div className="rp-hk" style={{ '--s': s + 'px', '--len': len + 'px', '--dl': delay + 's', ...style }} aria-hidden="true">
      <span className="str" /><div className="kt"><Chakra w={s - 16} c="#000080" /></div>
    </div>
  )
}
export function Balloon({ s = 44, c = '#ff9933', delay = 0, style }) {
  return <div className={'rp-bl' + (c === '#ffffff' ? ' w' : '')} style={{ '--s': s + 'px', '--c': c, '--dl': delay + 's', ...style }} aria-hidden="true"><i /><span /></div>
}
