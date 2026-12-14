import { useState } from 'react'

/** Image with a soft fade-in and an elegant fallback if the photo fails. */
export default function Img({ src, alt, className = '', eager = false }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`img ${className} img--${state}`}>
      {state !== 'error' && (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          onLoad={() => setState('ok')} onError={() => setState('error')} />
      )}
      {state === 'error' && <span className="img__fallback">Z</span>}
    </div>
  )
}
