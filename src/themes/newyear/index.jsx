import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../../lib/content'
import { Icon, Img, EmptyState } from '../../components/ui'
import { ProductCard, NewCard } from '../../components/Cards'
import IndiaMap from '../../components/IndiaMap'
import CustomSection, { SmartLink } from '../../components/HomeSections'
import HeroSlider from '../../components/HeroSlider'
import BrandListings from '../../components/BrandListings'
import { usePageTitle } from '../../lib/hooks'
import { Party, Sparks, Disco, Coin, Balloon, Reveal } from './Decor'
import Band from './Scenes'
import TopBar from './TopBar'
import { createJingle } from './sound'
import music from './assets/music.mp3'
import './newyear.css'

/* ============================================================================
   NEW YEAR 2027 HOME  –  everything for this theme lives in THIS folder (src/themes/newyear).
   Admin panel -> Theme -> New Year 2027  switches it ON / OFF.   Delete this folder and the website is exactly as before.
   It shows the same sections as the normal home page (same order, same products, same texts).
   ============================================================================ */

/* endless drag slider for “New Arrivals” (same behaviour as the normal home) */
function useEndless(trackRef, boxRef, dep) {
  useEffect(() => {
    const t = boxRef.current, k = trackRef.current; if (!t || !k) return
    const SPEED = 42, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, half = () => (k.scrollWidth + 16) / 2
    let pos = 0, v = reduce ? 0 : SPEED, drag = false, moved = false, sx = 0, sp = 0, lx = 0, lt = 0, pid = null, vis = true, last = performance.now(), raf = 0
    const wrap = () => { const h = half() || 1; pos = ((pos % h) + h) % h }, draw = () => { k.style.transform = 'translate3d(' + -pos + 'px,0,0)' }
    let io; if ('IntersectionObserver' in window) { io = new IntersectionObserver((e) => { vis = e[0].isIntersecting }); io.observe(t) }
    const down = (e) => { if (e.pointerType === 'mouse' && e.button !== 0) return; pid = e.pointerId; sx = lx = e.clientX; sp = pos; lt = performance.now(); moved = false; drag = false }
    const move = (e) => {
      if (e.pointerId !== pid) return; const dx = e.clientX - sx
      if (!drag) { if (Math.abs(dx) < 6) return; drag = true; moved = true; t.classList.add('drag'); try { t.setPointerCapture(pid) } catch { /* */ } }
      const now = performance.now(), dt = Math.max(1, now - lt); pos = sp - dx; wrap(); draw(); v = v * 0.6 + (-(e.clientX - lx) / dt * 1000) * 0.4; lx = e.clientX; lt = now
    }
    const end = (e) => { if (e.pointerId !== pid) return; pid = null; if (drag) { drag = false; t.classList.remove('drag'); try { t.releasePointerCapture(e.pointerId) } catch { /* */ } if (performance.now() - lt > 90) v = reduce ? 0 : SPEED } last = performance.now() }
    const click = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
    const ds = (e) => e.preventDefault()
    t.addEventListener('pointerdown', down); t.addEventListener('pointermove', move); t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end)
    t.addEventListener('click', click, true); t.addEventListener('dragstart', ds)
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!drag && vis) { const base = reduce ? 0 : SPEED; v += (base - v) * Math.min(1, dt * 2.5); pos += v * dt; wrap(); draw() }
      raf = requestAnimationFrame(tick)
    }
    draw(); raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io && io.disconnect(); t.removeEventListener('pointerdown', down); t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', end); t.removeEventListener('pointercancel', end); t.removeEventListener('click', click, true); t.removeEventListener('dragstart', ds) }
  }, [dep]) // eslint-disable-line
}

/* background music: tries to start at once, otherwise on the first tap; the little button mutes it (remembered) */
function useJingle(enabled) {
  const [muted, setMuted] = useState(() => { try { return localStorage.getItem('ny-mute') === '1' } catch { return false } })
  const [on, setOn] = useState(false)
  const j = useRef(null)
  useEffect(() => {
    if (!enabled || muted) { j.current && j.current.stop(); j.current = null; setOn(false); return }
    const jingle = j.current = createJingle(music, 0.5)
    let dead = false
    const evs = ['pointerdown', 'touchend', 'click', 'keydown']
    const unlock = () => { jingle.tryAgain().then((ok) => { if (ok && !dead) { evs.forEach((e) => removeEventListener(e, unlock, true)); setOn(true) } }) }
    jingle.start().then((ok) => { if (dead) return; if (ok) setOn(true); else evs.forEach((e) => addEventListener(e, unlock, true)) })
    const vis = () => { if (document.hidden) jingle.pause(); else jingle.resume() }
    document.addEventListener('visibilitychange', vis)
    return () => { dead = true; evs.forEach((e) => removeEventListener(e, unlock, true)); document.removeEventListener('visibilitychange', vis); jingle.stop(); setOn(false) }
  }, [enabled, muted])
  const toggle = () => setMuted((m) => { const n = !m; try { localStorage.setItem('ny-mute', n ? '1' : '0') } catch { /* */ } return n })
  return { muted, on, toggle }
}

const SECTIONS = ['hero', 'new_arrivals', 'listings', 'collections', 'banner', 'featured', 'map', 'why']
const isOn = (v, d = true) => (v === undefined || v === null ? d : ![false, 'false', 0, '0'].includes(v))

export default function NewYearHome() {
  const { c, t, P, categories } = useSite()
  usePageTitle('')
  const cfg = c('theme.newyear', {}) || {}
  const sound = isOn(cfg.sound), fw = isOn(cfg.fireworks), d3 = isOn(cfg.decor3d)
  const { muted, on: playing, toggle } = useJingle(sound)

  const hero = c('home.hero', {}), ban = c('home.banner', {}), why = c('home.why', [])
  const naCfg = c('home.new_arrivals', { mode: 'flagged', count: 8 })
  const saved = c('home.sections', null)
  const withNew = saved && !saved.some((x) => x.key === 'listings')
    ? (saved.some((x) => x.key === 'new_arrivals') ? saved.flatMap((x) => (x.key === 'new_arrivals' ? [x, { key: 'listings', enabled: true }] : [x])) : [...saved.slice(0, 1), { key: 'listings', enabled: true }, ...saved.slice(1)])
    : saved
  const order = (withNew || SECTIONS.map((key) => ({ key, enabled: true }))).filter((x) => x.enabled !== false)
  const flagged = P.filter((p) => p.is_new_arrival).sort((a, b) => a.new_arrival_order - b.new_arrival_order)
  const latest = [...P].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, naCfg.count || 8)
  const na = naCfg.mode === 'latest' ? latest : flagged // flagged mode: only products with the New Arrival toggle ON (no fallback to latest)
  const feat = P.filter((p) => p.is_featured).sort((a, b) => a.featured_order - b.featured_order)
  const idx = (p) => P.indexOf(p)
  const tRef = useRef(), kRef = useRef()
  useEndless(kRef, tRef, na.length)
  const tiles = categories.filter((x) => x.show_in_home)
  const reps = na.length ? Math.ceil(8 / na.length) : 1
  const half = Array.from({ length: reps }, () => na).flat()
  const wa = c('contact', {}).wa
  const mapOff = [false, 'false', 0].includes(c('home.map_visible', true))
  const banOff = [false, 'false', 0].includes(c('home.banner_visible', true)) // admin panel -> Website switches -> Offer banner

  const S = {
    hero: (
      <div key="hero" className="ny-hero">
        <HeroSlider hero={hero} label={t('home.hero_label', 'Shop the collection')} />
        {d3 ? <>
          <Disco s={64} len={36} style={{ left: '3%', top: 0 }} />
          <Disco s={46} len={66} delay={0.6} style={{ left: '8.5%', top: 0 }} />
          <Disco s={58} len={30} delay={1.1} style={{ right: '3%', top: 0 }} />
          <Disco s={42} len={72} delay={0.3} style={{ right: '9%', top: 0 }} />
          <Coin s={46} style={{ left: '2.5%', bottom: '6%' }} /><Coin s={40} delay={1.4} style={{ right: '2.5%', bottom: '7%' }} />
          <Balloon c="#ff4fa3" s={34} style={{ left: '1%', bottom: '24%' }} /><Balloon c="#4fd8ff" s={30} delay={1.2} style={{ right: '1%', bottom: '28%' }} />
        </> : null}
      </div>
    ),
    new_arrivals: (
      <section key="na" className="na">
        <div className="w"><div className="nh"><div><span className="cap">{t('home.na_cap', 'Just arrived')}</span><h2 className="it">{t('home.na_title', 'New Arrivals')}</h2></div></div></div>
        {na.length ? (
          <div className="nt" id="nt" ref={tRef} aria-label={t('home.na_title', 'New Arrivals')}>
            <div className="ntk" id="ntk" ref={kRef}>
              {half.map((p, i) => <NewCard key={'a' + i} p={p} i={idx(p)} />)}
              {half.map((p, i) => <NewCard key={'b' + i} p={p} i={idx(p)} hidden />)}
            </div>
          </div>
        ) : (
          <div className="w">
            <EmptyState k="hanger" title={t('home.na_empty_title', 'New styles arriving soon')} text={t('home.na_empty_text', 'Ask us on WhatsApp to see what is new in the store.')}>
              <a className="btn s" href={`https://wa.me/${wa}`} target="_blank" rel="noopener">{t('common.ask_whatsapp', 'Ask on WhatsApp')}</a>
            </EmptyState>
          </div>
        )}
      </section>
    ),
    listings: <BrandListings key="listings" />,
    collections: tiles.length ? (
      <section key="col">
        <div className="w">
          <div className="hd"><span className="cap">{t('home.col_cap', 'Explore')}</span><h2 className="it">{t('home.col_title', 'Curated Collections')}</h2></div>
          <div className="cg">
            {tiles.map((x, i) => (
              <SmartLink key={x.slug} className="cc" to={x.link_url || '/shop/' + x.slug}>
                <Img src={x.image_url} i={i + 1} alt={x.name} />
                <div className="tx"><h3>{x.name}</h3><i className="ln" /><span className="sn">{t('home.shop_now', 'Shop now')} <Icon n="ic.arrow" s={16} /></span></div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>
    ) : null,
    banner: banOff ? null : (
      <div key="ban" className="ban">
        <Img src={ban.image} i={10} alt={ban.title} />
        <div className="tx"><span className="cap">{ban.caption}</span><h2 className="sp">{ban.title}</h2><SmartLink className="btn s" to={ban.link}>{ban.button}<Icon n="ic.arrow" s={16} /></SmartLink></div>
      </div>
    ),
    featured: feat.length ? (
      <section key="feat">
        <div className="w">
          <div className="hd"><span className="cap">{t('home.feat_cap', 'Popular right now')}</span><h2 className="sp">{t('home.feat_title', 'Featured pieces')}</h2></div>
          <div className="gr">{feat.map((p) => <ProductCard key={p.id} p={p} i={idx(p)} />)}</div>
          <p style={{ textAlign: 'center', marginTop: 30 }}><Link className="btn" to="/shop">{t('home.view_all', 'View all')}<Icon n="ic.arrow" s={16} /></Link></p>
        </div>
      </section>
    ) : null,
    map: mapOff ? null : <section key="map" className="dk ms" aria-label={t('home.map_label', 'Our sourcing markets across India')}><IndiaMap /></section>,
    why: (
      <section key="why" className="why" aria-label={t('home.why_label', 'Why shop with us')}>
        <div className="w"><h2>{t('home.why_title', 'Why shop with us')}</h2>
          <ul>{why.map((w, i) => <li key={i}><Icon n={w.icon} s={w.icon === 'wa' ? 24 : 26} /><span>{w.text}</span></li>)}</ul>
        </div>
      </section>
    ),
  }
  const parts = order.map((x, i) => (x.type ? <CustomSection key={x.key || 'c' + i} s={x} /> : S[x.key] || null)).filter(Boolean)
  /* every section gets its own New Year band after it; sections fade in as they scroll into view (the big banner shows at once) */
  const out = []
  parts.forEach((el, i) => {
    out.push(el.key === 'hero' ? el : <Reveal key={'r' + i}>{el}</Reveal>)
    out.push(<Band key={'b' + i} i={i} />)
  })

  return (
    <div className="nym">
      <Party fireworks={fw} />
      <TopBar />
      <Sparks />
      {out}
      <div className="ny-end">
        <Sparks n={22} />
        <div className="ny-end-card">
          <small>{t('ny.small', 'Goodbye 2026 \u2022 Welcome 2027')}</small>
          <div className="big">Happy <em>New Year</em></div>
          <div className="y"><span>2026</span><i>{'\u279c'}</i><b>2027</b></div>
          <p>{t('ny.wish', 'Thank you for being with us this year. Wishing you and your family health, happiness and a very prosperous 2027!')}</p>
        </div>
      </div>
      {sound ? (
        <button type="button" className={'ny-snd' + (muted ? ' off' : '') + (playing ? ' on' : '')} onClick={toggle} aria-pressed={!muted} aria-label={muted ? 'Turn New Year music on' : 'Turn New Year music off'}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M9 3v11.3A3.5 3.5 0 1 0 11 17.500V7h8V3z" /></svg>
          {muted ? <i className="sl" /> : null}
        </button>
      ) : null}
    </div>
  )
}
