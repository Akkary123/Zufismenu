import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

/* global __LAN_IP__ */
function menuUrl() {
  const u = new URL(window.location.href)
  u.hash = ''
  // When running on this computer, point phones at its Wi-Fi address instead of "localhost".
  if (['localhost', '127.0.0.1'].includes(u.hostname) && typeof __LAN_IP__ !== 'undefined' && __LAN_IP__) u.hostname = __LAN_IP__
  return u.toString()
}

export default function QRModal({ open, onClose }) {
  const [src, setSrc] = useState('')
  const url = open ? menuUrl() : ''
  useEffect(() => {
    if (!open) return
    QRCode.toDataURL(url, { margin: 1, width: 520, color: { dark: '#17110c', light: '#fff8ee' }, errorCorrectionLevel: 'H' }).then(setSrc)
  }, [open, url])

  return (
    <div className={`modal ${open ? 'is-open' : ''}`} aria-hidden={!open} onClick={onClose}>
      <div className="qr" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Menu QR code">
        <button className="iconbtn qr__close" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        <p className="eyebrow">Table card preview</p>
        <h3 className="h3">Scan for the menu</h3>
        <div className="qr__frame">
          {src && <img src={src} alt="QR code linking to this menu" />}
          <span className="qr__logo"><Logo size={64} /></span>
        </div>
        <p className="qr__url">{url}</p>
        <p className="qr__fine">Print this on table cards, the counter and the fridge door.</p>
      </div>
    </div>
  )
}
