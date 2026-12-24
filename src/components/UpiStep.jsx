import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import { useSite } from '../lib/content'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import { OrderBill } from './Bill'
import { Band, WaIcon, useBar } from './ui'
import { money, wa } from '../lib/format'

/* Manual UPI: customer pays to the shop's UPI ID, then enters the UTR. Admin checks and approves. */
export default function UpiStep({ o, num, upi }) {
  const { t } = useSite()
  const { refreshOrders } = useAuth()
  const [qr, setQr] = useState(''), [utr, setUtr] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [copied, setCopied] = useState(false)
  const link = `upi://pay?pa=${encodeURIComponent(upi.vpa)}&pn=${encodeURIComponent(upi.name || '')}&am=${Number(o.total).toFixed(2)}&cu=INR&tn=${encodeURIComponent(o.id)}`
  useEffect(() => { QRCode.toDataURL(link, { width: 260, margin: 2 }).then(setQr, () => {}) }, [link])
  useBar(null)
  const waiting = o.payStatus === 'verifying'
  useEffect(() => { if (!waiting) return; const id = setInterval(refreshOrders, 15000); return () => clearInterval(id) }, [waiting]) // eslint-disable-line
  const send = async (e) => {
    e.preventDefault()
    const u = utr.replace(/\s/g, '')
    if (!/^\d{12}$/.test(u)) return setErr(t('pay.e_utr', 'Enter the 12 digit UTR number from your UPI app.'))
    setBusy(true); setErr('')
    const { error } = await supabase.rpc('submit_utr', { p_order: o.id, p_utr: u })
    if (error) setErr(error.message); else await refreshOrders()
    setBusy(false)
  }
  return (
    <>
      <Band cpt k={t('pay.k', 'Payment')} title={waiting ? t('pay.review', 'We are checking your payment') : t('pay.upi_title', 'Pay by UPI')}
        sub={waiting ? t('pay.upi_wait', 'Please do not pay again. Your order is confirmed after we check the payment.') : t('pay.upi_sub', 'Pay the exact amount, then enter the UTR number below.')} />
      <div className="w vxw"><div className="vxc qrw">
        <div className="qra">{money(o.total)}</div>
        <div className="qri"><span>{t('pay.order_id', 'Order ID')}: <b>{o.id}</b></span></div>
        {!waiting ? <>
          {upi.qr || qr ? <img src={upi.qr || qr} alt="UPI QR code" width="260" style={{ maxWidth: '100%', margin: '12px auto', display: 'block' }} /> : null}
          <p>{t('pay.upi_id', 'UPI ID')}: <b style={{ wordBreak: 'break-all' }}>{upi.vpa}</b> <button type="button" className="btn sm" onClick={() => navigator.clipboard?.writeText(upi.vpa).then(() => setCopied(true))}>{copied ? t('pay.copied', 'Copied') : t('pay.copy', 'Copy')}</button></p>
          {upi.name ? <p>{upi.name}</p> : null}
          {upi.note ? <p>{upi.note}</p> : null}
          <a className="btn s" href={link}>{t('pay.open_app', 'Open UPI app')}</a>
          {o.payStatus === 'failed' ? <p className="vxe">{o.message}</p> : null}
          <form className="vxf" onSubmit={send}>
            <label>{t('pay.utr', 'UTR / transaction number (12 digits)')}<input inputMode="numeric" autoComplete="off" maxLength={16} value={utr} onChange={(e) => setUtr(e.target.value)} required /></label>
            <p className="vxe" role="alert">{err}</p>
            <button className="btn s mv" type="submit" disabled={busy}>{t('pay.submit_utr', 'I have paid')}</button>
          </form>
        </> : null}
        <OrderBill o={o} />
        <Link className="btn" to={'/order/' + encodeURIComponent(o.id)}>{t('pay.back_order', 'My order')}</Link>
        <a className="btn wgn" target="_blank" rel="noopener" href={wa(num, `${t('pay.wa_msg2', 'Hello {brand}, I need help with the payment for order')} ${o.id}.`)}><WaIcon s={16} />{t('pay.help_wa', 'Need help? WhatsApp us')}</a>
      </div></div>
    </>
  )
}
