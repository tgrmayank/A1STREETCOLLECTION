import { Component, lazy, Suspense, useState } from 'react'
import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Pay from './pages/Pay'
import Account, { OrderDetail, Track } from './pages/Account'
import { Policy, About, Contact } from './pages/Static'
import NotFound from './pages/NotFound'
import FindUs from './pages/FindUs'
import ComingSoon from './pages/ComingSoon'
import { useSite } from './lib/content'

/* Optional seasonal home pages (admin panel -> Theme). Each lives only in its own folder (src/themes/christmas, newyear, sankranti, republic).
   If a folder is deleted this finds nothing and the normal Home is used - nothing else needs to change. */
const THEME_FILES = import.meta.glob('./themes/*/index.jsx')
const themeHome = (n) => { const f = THEME_FILES['./themes/' + n + '/index.jsx']; return f ? lazy(f) : null }
const XmasHome = themeHome('christmas'), NewYearHome = themeHome('newyear'), SankrantiHome = themeHome('sankranti'), RepublicHome = themeHome('republic')

/* Safety net: if a seasonal home ever fails to load or crashes (for example its folder was just deleted), the normal Home is shown instead of an error. */
class ThemeGuard extends Component {
  constructor(p) { super(p); this.state = { bad: false } }
  static getDerivedStateFromError() { return { bad: true } }
  componentDidCatch(err) { try { console.error('[theme] the seasonal home failed, showing the normal home instead:', err) } catch { /* */ } }
  render() { return this.state.bad ? <Home /> : <Suspense fallback={null}>{this.props.children}</Suspense> }
}

const ProductReview = () => <Product review />
function PolicyRoute() { const { slug } = useParams(); const { pages } = useSite(); return pages.some((p) => p.slug === slug) ? <Policy slug={slug} /> : <NotFound /> }

/* Coming-soon mode (admin panel -> Home and settings -> Website switches). While it is ON every visitor sees the coming-soon page.
   The owner can still open the real website with  ?preview=1  (remembered for this tab), and see the page itself with  ?cs_preview=1 . */
const flag = (name) => { try { return new URLSearchParams(window.location.search).get(name) === '1' } catch { return false } }
const isOn = (v) => v === true || v === 'true'

export default function App() {
  const { c, flagsReady } = useSite()
  const [owner] = useState(() => { try { if (flag('preview')) sessionStorage.setItem('ve-preview', '1'); return sessionStorage.getItem('ve-preview') === '1' } catch { return flag('preview') } })
  const [showPage] = useState(() => flag('cs_preview'))
  const [xmasPreview] = useState(() => flag('xmas_preview'))
  const [nyPreview] = useState(() => flag('newyear_preview'))
  const [skPreview] = useState(() => flag('sankranti_preview'))
  const [rpPreview] = useState(() => flag('republic_preview'))
  const cs = c('site.coming_soon', null)
  const th = c('theme.christmas', null)
  const ny = c('theme.newyear', null)
  const sk = c('theme.sankranti', null)
  const rp = c('theme.republic', null)
  const xmas = !!XmasHome && !nyPreview && !skPreview && !rpPreview && (xmasPreview || (th && isOn(th.enabled)))
  const nyear = !!NewYearHome && !xmas && !skPreview && !rpPreview && (nyPreview || (ny && isOn(ny.enabled)))
  const sank = !!SankrantiHome && !xmas && !nyear && !rpPreview && (skPreview || (sk && isOn(sk.enabled)))
  const repub = !!RepublicHome && !xmas && !nyear && !sank && (rpPreview || (rp && isOn(rp.enabled)))
  if (!flagsReady && !flag('cs_preview')) return null // wait (max 1.5 s) for the live switch so a closed website never flashes
  if (showPage || (cs && isOn(cs.enabled) && !owner)) return <ComingSoon cfg={cs} />
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={xmas ? <ThemeGuard><XmasHome /></ThemeGuard> : nyear ? <ThemeGuard><NewYearHome /></ThemeGuard> : sank ? <ThemeGuard><SankrantiHome /></ThemeGuard> : repub ? <ThemeGuard><RepublicHome /></ThemeGuard> : <Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:cat" element={<Shop />} />
        <Route path="product/:slug" element={<Product />} />
        <Route path="product/:slug/review" element={<ProductReview />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/:step" element={<Checkout />} />
        <Route path="pay/:id" element={<Pay />} />
        <Route path="pay/:id/:step" element={<Pay />} />
        <Route path="account" element={<Account />} />
        <Route path="orders" element={<Account ordersView />} />
        <Route path="order/:id" element={<OrderDetail />} />
        <Route path="track" element={<Track />} />
        <Route path="find-us" element={<FindUs />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="delivery" element={<Navigate to="/shipping" replace />} />
        <Route path=":slug" element={<PolicyRoute />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
