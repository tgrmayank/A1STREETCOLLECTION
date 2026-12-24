import { Link } from 'react-router-dom'
import { useSite } from '../lib/content'
import { EmptyState } from '../components/ui'
import { ListingCard, useListings } from '../components/BrandListings'
import { usePageTitle } from '../lib/hooks'

/* Full page for the "Our Achievements" section (/find-us). */
export default function FindUs() {
  const { t, c } = useSite()
  const { cfg, items } = useListings()
  const title = cfg.page_title || cfg.title || t('listings.title', 'Our Achievements')
  usePageTitle(title)
  const wa = c('contact', {}).wa
  return (
    <>
      <div className="cth"><span className="k">{cfg.caption || t('listings.caption', 'Featured Find us online listed')}</span><h1>{title}</h1>{cfg.page_text || cfg.subtitle ? <p>{cfg.page_text || cfg.subtitle}</p> : null}</div>
      <div className="w pgm">
        <nav className="bc" aria-label="Breadcrumb"><Link to="/">{t('common.home', 'Home')}</Link><span>/</span><b>{title}</b></nav>
        {items.length ? <div className="bl-g">{items.map((x, i) => <ListingCard key={x.id} x={x} i={i} />)}</div> : (
          <EmptyState k="box" title={t('listings.empty_title', 'Nothing listed yet')} text={t('listings.empty_text', 'Please check back soon, or ask us on WhatsApp.')}>
            <a className="btn s" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">{t('common.ask_whatsapp', 'Ask on WhatsApp')}</a>
          </EmptyState>
        )}
      </div>
    </>
  )
}
