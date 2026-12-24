import { useSite } from './content'
import { useStore } from './store'
import { useAuth } from './auth'

/** Coupons come from the `coupons` table (active ones only). Rules are re-checked again on the server in place_order(). */
export function useCoupons() {
  const { coupons: all, t, byId } = useSite()
  const coupons = all.filter((c) => !c.expires_at || new Date(c.expires_at) > new Date())
  const { cart, couponCode, setCoupon } = useStore()
  const { orders } = useAuth()
  /* A coupon can be limited to chosen categories and/or products (admin -> Coupons). Empty = the whole shop. */
  const ids = (v) => (Array.isArray(v) ? v.map(String) : [])
  const scoped = (cp) => ids(cp.category_ids).length > 0 || ids(cp.product_ids).length > 0
  const okItem = (cp, p) => {
    if (!scoped(cp)) return true
    if (ids(cp.product_ids).includes(String(p.id))) return true
    const cats = ids(cp.category_ids)
    return [p.category_id, ...(p.extra_category_ids || [])].some((i) => i != null && cats.includes(String(i)))
  }
  const rows = cart.map((x) => ({ x, p: byId[x.id] })).filter((r) => r.p)
  const eligible = (cp) => rows.filter((r) => okItem(cp, r.p))
  const pieces = cart.reduce((a, x) => a + x.q, 0)
  const check = (cp) => {
    if (cp.first_order_only && orders.length) return t('coupon.first_only', 'Valid on your first order only.')
    const el = eligible(cp)
    if (scoped(cp) && !el.length) return t('coupon.not_eligible', 'Works only on selected products or categories. None of them are in your cart.')
    const have = scoped(cp) ? el.reduce((a, r) => a + r.x.q, 0) : pieces
    if (cp.min_pieces && have < cp.min_pieces) { const m = cp.min_pieces - have; return t('coupon.add_more', 'Add {m} more piece(s) to use this.', { m }) }
    return ''
  }
  /* rupees off for the customer's view (the server calculates the real amount in place_order()). Only eligible items count. */
  const discount = (cp) => {
    const el = eligible(cp)
    if (el.some((r) => r.p.price == null)) return 0
    const sum = el.reduce((a, r) => a + Number(r.p.price) * r.x.q, 0)
    return cp.kind === 'flat' ? Math.min(Number(cp.value), sum) : Math.round((sum * Number(cp.value)) / 100)
  }
  const current = couponCode ? coupons.find((x) => x.code === couponCode) || null : null
  const applied = current && !check(current) ? current : null
  const apply = (raw) => {
    const code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (!code) return t('coupon.enter', 'Please enter a coupon code.')
    const cp = coupons.find((x) => x.code === code)
    if (!cp) return t('coupon.invalid', '“{raw}” is not a valid coupon code. Check the spelling or view all coupons.', { raw: String(raw).trim() })
    const why = check(cp); if (why) return cp.code + ': ' + why
    setCoupon(cp.code); return null
  }
  return { list: coupons, current, applied, check, apply, scoped, discount, remove: () => setCoupon('') }
}
