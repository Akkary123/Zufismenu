import { useState } from 'react'
import Icon from './Icon.jsx'

export default function ConceptBanner() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('zufis-banner') !== 'off')
  if (!open) return null
  return (
    <div className="concept" role="note">
      <span className="concept__dot" />
      <p><b>Concept preview.</b> Products, photos &amp; prices are samples.</p>
      <button onClick={() => { sessionStorage.setItem('zufis-banner', 'off'); setOpen(false) }} aria-label="Dismiss">
        <Icon name="close" size={14} />
      </button>
    </div>
  )
}
