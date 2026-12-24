import { useCallback, useEffect, useRef, useState } from 'react'
import { Img } from './ui'
import { SmartLink } from './HomeSections'

/* Home page top banner.
   Slides come from the admin panel (Home and settings -> Big banner): any number of pictures and at most ONE video.
   Old banners that only have a single "image" keep working. */
const EFFECTS = ['fade', 'slide', 'zoom', 'reveal']

export const heroSlides = (h) => {
  const list = Array.isArray(h.slides) ? h.slides : []
  const out = []
  let video = false
  for (const s of list) {
    if (!s || s.enabled === false) continue
    if (s.type === 'video') { if (s.video && !video) { video = true; out.push(s) } } // one video only
    else if (s.image) out.push(s)
  }
  if (!out.length && h.image) out.push({ type: 'image', image: h.image, alt: h.alt, link: h.link })
  return out
}

function Slide({ s, i, on, near, alt, reduce, onEnded, audible, onBlock }) {
  const v = useRef(null)
  const isVideo = s.type === 'video'
  /* start from the beginning when the slide comes on; if the browser refuses sound, play muted and tell the slider */
  useEffect(() => {
    const el = v.current; if (!el) return
    if (on) {
      el.currentTime = 0; el.muted = !audible
      const p = el.play()
      if (p && p.catch) p.catch(() => { if (!el.muted) { el.muted = true; onBlock && onBlock(); const q = el.play(); if (q && q.catch) q.catch(() => {}) } })
    } else el.pause()
  }, [on]) // eslint-disable-line
  /* sound follows the slider (speaker button, banner scrolled out of view) */
  useEffect(() => { const el = v.current; if (el) el.muted = !audible }, [audible])
  const media = isVideo ? (
    <video ref={v} className="hs-v" muted playsInline preload={near ? 'auto' : 'none'} poster={s.poster || undefined}
      src={near ? s.video : undefined} loop={!onEnded} onEnded={onEnded} aria-label={s.alt || alt} />
  ) : <Img src={s.image} i={i === 0 ? 0 : 1} alt={s.alt || alt} />
  return s.link ? <SmartLink className="hs-l" to={s.link} tabIndex={on ? 0 : -1} aria-label={s.alt || alt || undefined}>{media}</SmartLink> : <div className="hs-l">{media}</div>
}

/* sound = true only on the plain Home page (the seasonal themes play their own music and do not pass it). */
export default function HeroSlider({ hero, label, sound = false }) {
  const slides = heroSlides(hero), n = slides.length
  const fx = EFFECTS.includes(hero.effect) ? hero.effect : 'fade'
  const secs = Math.min(20, Math.max(2, Number(hero.interval) || 5))
  const auto = hero.autoplay !== false && hero.autoplay !== 'false'
  const size = hero.size === 'big' ? 'big' : 'wide' // wide = 1672x941, big = 1448x1086
  const [cur, setCur] = useState(0), [prev, setPrev] = useState(-1), [dir, setDir] = useState(1)
  const [mute, setMute] = useState(false), [blocked, setBlocked] = useState(false), [seen, setSeen] = useState(true)
  const box = useRef(null), paused = useRef(false), vis = useRef(true), timer = useRef(0), drag = useRef(null), moved = useRef(false)
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches

  const go = useCallback((k, d) => {
    if (n < 2) return
    setCur((c) => { const nx = (k + n) % n; if (nx === c) return c; setPrev(c); setDir(d || (nx > c ? 1 : -1)); return nx })
  }, [n])
  const next = useCallback(() => setCur((c) => { const nx = (c + 1) % n; setPrev(c); setDir(1); return nx }), [n])
  useEffect(() => { if (cur >= n) setCur(0) }, [n]) // eslint-disable-line

  /* auto change: pictures wait for the time set in the admin, the video plays to its end first */
  useEffect(() => {
    clearTimeout(timer.current)
    if (n < 2 || !auto) return
    const s = slides[cur]
    if (s && s.type === 'video') { timer.current = setTimeout(() => { if (!paused.current) next() }, 60000); return () => clearTimeout(timer.current) } // safety cap, normally onEnded moves on
    const tick = () => { if (paused.current || !vis.current || document.hidden) timer.current = setTimeout(tick, 800); else next() }
    timer.current = setTimeout(tick, secs * 1000)
    return () => clearTimeout(timer.current)
  }, [cur, n, auto, secs]) // eslint-disable-line
  useEffect(() => {
    const el = box.current; if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((e) => { vis.current = e[0].isIntersecting; setSeen(e[0].isIntersecting) }); io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (prev < 0) return; const t = setTimeout(() => setPrev(-1), 1100); return () => clearTimeout(t) }, [prev])

  /* browsers block sound until the visitor touches the page: the first tap / key then switches it on */
  useEffect(() => {
    if (!blocked) return
    const h = (e) => {
      if (e.target && e.target.closest && e.target.closest('.hs-snd')) return
      setBlocked(false)
      if (!mute) { const el = box.current && box.current.querySelector('.hs-s.on video'); if (el) el.muted = false }
    }
    const ev = ['pointerdown', 'keydown', 'touchend']
    ev.forEach((x) => window.addEventListener(x, h, true))
    return () => ev.forEach((x) => window.removeEventListener(x, h, true))
  }, [blocked, mute])
  const toggleSound = () => {
    const off = !(mute || blocked), el = box.current && box.current.querySelector('.hs-s.on video')
    if (el) el.muted = off // inside the tap, so the browser allows it
    setMute(off); setBlocked(false)
  }

  const down = (e) => { if (n < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return; drag.current = { x: e.clientX, y: e.clientY }; moved.current = false }
  const up = (e) => {
    const d = drag.current; drag.current = null; if (!d) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) { moved.current = true; go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1) }
  }
  const click = (e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false } }

  if (!n) return null
  return (
    <section className="hero hs" data-size={size} data-fx={reduce ? 'fade' : fx} data-dir={dir > 0 ? 'f' : 'b'} ref={box} aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { paused.current = false }}
      onFocusCapture={() => { paused.current = true }} onBlurCapture={() => { paused.current = false }}>
      <div className="hs-st" onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current = null }} onClickCapture={click}>
        {slides.map((s, i) => (
          <div key={i} className={'hs-s' + (i === cur ? ' on' : '') + (i === prev ? ' out' : '')} aria-hidden={i !== cur} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${n}`}>
            <Slide s={s} i={i} on={i === cur} near={i === cur || i === (cur + 1) % n || i === prev} alt={hero.alt} reduce={reduce} onEnded={n > 1 ? next : undefined}
              audible={sound && !!s.sound && i === cur && seen && !mute && !blocked} onBlock={() => setBlocked(true)} />
          </div>
        ))}
      </div>
      {sound && slides[cur] && slides[cur].type === 'video' && slides[cur].sound ? (
        <button type="button" className="hs-snd" onClick={toggleSound} aria-label={mute || blocked ? 'Turn sound on' : 'Turn sound off'} aria-pressed={!(mute || blocked)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
            {mute || blocked ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
        </button>
      ) : null}
      {n > 1 && hero.arrows !== false ? <>
        <button type="button" className="hs-a hs-p" aria-label="Previous slide" onClick={() => go(cur - 1, -1)}>‹</button>
        <button type="button" className="hs-a hs-n" aria-label="Next slide" onClick={() => go(cur + 1, 1)}>›</button>
      </> : null}
      {n > 1 && hero.dots !== false ? (
        <div className="hs-d" role="tablist">{slides.map((_, i) => <button key={i} type="button" role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}`} className={i === cur ? 'on' : ''} onClick={() => go(i)} />)}</div>
      ) : null}
    </section>
  )
}
