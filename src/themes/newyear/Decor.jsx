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
  return <div ref={ref} className={'ny-rv' + (on ? ' in' : '')}>{children}</div>
}

/* ============ fireworks + confetti on one light canvas (tap anywhere = a firework) ============ */
const COL = ['#ffd978', '#ffffff', '#ff4fa3', '#4fd8ff', '#ff9f43', '#9bff6b', '#b388ff']
export function Party({ fireworks = true }) {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current; if (!c || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const x = c.getContext('2d'); let w = 0, h = 0, raf = 0, last = performance.now(), next = 0.6
    const dpr = Math.min(1.5, window.devicePixelRatio || 1), small = innerWidth < 700
    const rockets = [], sparks = [], conf = []
    const mkc = (any) => ({ x: Math.random() * (w || 1000), y: any ? Math.random() * (h || 700) : -14, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 6, vy: 40 + Math.random() * 60, ph: Math.random() * 6.28, sw: 14 + Math.random() * 26, col: COL[(Math.random() * COL.length) | 0] })
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); const n = small ? 16 : 34; while (conf.length < n) conf.push(mkc(true)); conf.length = n }
    const burst = (bx, by) => {
      const n = small ? 26 : 42, col = COL[(Math.random() * COL.length) | 0], col2 = COL[(Math.random() * COL.length) | 0], sp = 90 + Math.random() * 90
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + Math.random() * 0.2, s = sp * (0.55 + Math.random() * 0.6); sparks.push({ x: bx, y: by, px: bx, py: by, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, dec: 0.55 + Math.random() * 0.5, col: i % 3 ? col : col2 }) }
      if (sparks.length > 420) sparks.splice(0, sparks.length - 420)
    }
    const launch = (tx, ty) => rockets.push({ x: tx, y: h + 10, ty, vy: -(520 + Math.random() * 160) })
    const tap = (e) => { if (!fireworks || document.hidden) return; const t = e.target; if (t && t.closest && t.closest('a,button,input,textarea,select,label')) return; burst(e.clientX, e.clientY) }
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!document.hidden) {
        x.clearRect(0, 0, w, h)
        if (fireworks) { next -= dt; if (next <= 0) { next = 1.4 + Math.random() * 2.2; launch(w * (0.12 + Math.random() * 0.76), h * (0.12 + Math.random() * 0.4)) } }
        x.globalCompositeOperation = 'lighter'
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i]; r.y += r.vy * dt
          x.strokeStyle = 'rgba(255,230,160,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(r.x, r.y); x.lineTo(r.x, r.y + 16); x.stroke()
          if (r.y <= r.ty) { burst(r.x, r.y); rockets.splice(i, 1) }
        }
        x.lineWidth = 1.6; x.lineCap = 'round'
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]; s.px = s.x; s.py = s.y; s.vx *= 0.985; s.vy = s.vy * 0.985 + 110 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.dec * dt
          if (s.life <= 0) { sparks.splice(i, 1); continue }
          x.globalAlpha = s.life; x.strokeStyle = s.col; x.beginPath(); x.moveTo(s.px, s.py); x.lineTo(s.x, s.y); x.stroke()
        }
        x.globalCompositeOperation = 'source-over'
        for (const p of conf) {
          p.y += p.vy * dt; p.ph += dt * 1.1; p.r += p.vr * dt
          if (p.y > h + 12) Object.assign(p, mkc(false))
          x.globalAlpha = 0.85; x.setTransform(dpr * Math.cos(p.r), dpr * Math.sin(p.r), -dpr * Math.sin(p.r), dpr * Math.cos(p.r), (p.x + Math.sin(p.ph) * p.sw) * dpr, p.y * dpr)
          x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        }
        x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalAlpha = 1
      }
      raf = requestAnimationFrame(tick)
    }
    size(); addEventListener('resize', size); addEventListener('pointerdown', tap, { passive: true }); raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointerdown', tap) }
  }, [fireworks])
  return <canvas ref={cv} className="ny-party" aria-hidden="true" />
}

/* ============ a row of twinkling gold sparkles ============ */
export function Sparks({ n = 22 }) {
  const [ref, on] = useInView()
  return (
    <div ref={ref} className={'ny-sparks' + (on ? ' in' : '')} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <i key={i} style={{ left: (i / (n - 1)) * 100 + '%', top: 6 + ((i * 7) % 5) * 4 + 'px', animationDelay: (i % 7) * 0.23 + 's', '--s': 5 + (i % 3) * 2 + 'px' }} />)}
    </div>
  )
}

/* ============ 3D things (pure CSS) ============ */
export function Disco({ s = 70, len = 40, delay = 0, style }) {
  return (
    <div className="ny-dc" style={{ '--s': s + 'px', '--len': len + 'px', '--dl': delay + 's', ...style }} aria-hidden="true">
      <span className="str" /><div className="sw"><span className="cap" /><div className="ball"><i /><b /></div></div>
    </div>
  )
}
export function Coin({ s = 56, delay = 0, style }) {
  return (
    <div className="ny-coin" style={{ '--s': s + 'px', '--dl': delay + 's', ...style }} aria-hidden="true">
      <div className="in">{[-3, -1.5, 0, 1.5, 3].map((z) => <i key={z} className="rim" style={{ transform: `translateZ(${z}px)` }} />)}<i className="fc f">27</i><i className="fc k">27</i></div>
    </div>
  )
}
export function Balloon({ c = '#ff4fa3', s = 44, delay = 0, label, style }) {
  return (
    <div className="ny-bl" style={{ '--c': c, '--s': s + 'px', '--dl': delay + 's', ...style }} aria-hidden="true">
      <div className="sw"><i className="b">{label ? <b>{label}</b> : null}</i><i className="k" /><i className="t" /></div>
    </div>
  )
}
