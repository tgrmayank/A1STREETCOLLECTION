import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../lib/content'
import { Icon, Img } from './ui'
import { SmartLink } from './HomeSections'

/* "Our Achievements": the places your brand is listed (Instagram, marketplaces, news...).
   Managed in the admin panel -> Our Achievements. Slides by hand only (swipe / drag / arrows), never on its own. */
export const useListings = () => {
  const { c, listings } = useSite()
  const cfg = c('home.listings', {})
  const on = ![false, 'false', 0].includes(cfg.enabled)
  return { cfg, on, items: (listings || []).filter((x) => x.active !== false && x.image_url && x.link_url) }
}

export function ListingCard({ x, i }) {
  return (
    <SmartLink className="bl-c" to={x.link_url} aria-label={x.name}>
      <span className="bl-im"><Img src={x.image_url} i={i + 1} alt={x.name} /></span>
      <span className="bl-n">{x.name}</span>
      {x.caption ? <span className="bl-s">{x.caption}</span> : null}
    </SmartLink>
  )
}

export default function BrandListings() {
  const { t } = useSite()
  const { cfg, on, items } = useListings()
  const tr = useRef(null), [edge, setEdge] = useState({ l: true, r: false })
  const sync = () => { const e = tr.current; if (!e) return; setEdge({ l: e.scrollLeft < 4, r: e.scrollLeft + e.clientWidth >= e.scrollWidth - 4 }) }
  useEffect(() => { sync(); addEventListener('resize', sync); return () => removeEventListener('resize', sync) }, [items.length]) // eslint-disable-line
  const by = (d) => { const e = tr.current; if (e) e.scrollBy({ left: d * Math.max(240, e.clientWidth * 0.8), behavior: 'smooth' }) }
  if (!on || !items.length) return null
  return (
    <section className="bl" aria-label={cfg.title || t('listings.title', 'Our Achievements')}>
      <div className="w">
        <div className="hd">
          <span className="cap">{cfg.caption || t('listings.caption', 'Featured Find us online listed')}</span>
          <h2 className="sp">{cfg.title || t('listings.title', 'Our Achievements')}</h2>
          {cfg.subtitle ? <p>{cfg.subtitle}</p> : null}
        </div>
      </div>
      <div className="bl-w">
        <div className="bl-t" ref={tr} onScroll={sync} tabIndex={0} aria-label={cfg.title || 'Listings'}>
          {items.map((x, i) => <ListingCard key={x.id} x={x} i={i} />)}
        </div>
        <button type="button" className="bl-a bl-p" aria-label="Previous" disabled={edge.l} onClick={() => by(-1)}>‹</button>
        <button type="button" className="bl-a bl-n2" aria-label="Next" disabled={edge.r} onClick={() => by(1)}>›</button>
      </div>
      {cfg.show_all !== false ? (
        <p className="bl-all"><Link className="btn" to="/find-us">{cfg.button || t('listings.view_all', 'View all')}<Icon n="ic.arrow" s={16} /></Link></p>
      ) : null}
    </section>
  )
}
