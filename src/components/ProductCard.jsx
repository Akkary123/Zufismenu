import { useState } from 'react'
import Img from './Img.jsx'
import Icon from './Icon.jsx'
import Price from './Price.jsx'
import { usePicksCtx } from '../hooks/usePicks.js'

/**
 * Reusable product card.
 * variant="row"  → menu list card (image left on phones, tile on desktop)
 * variant="tile" → fridge display card
 */
export default function ProductCard({ product: p, onOpen, variant = 'row', index = 0 }) {
  const [fact, setFact] = useState(false)
  const { has, toggleQuick } = usePicksCtx()
  const picked = has(p.id)

  return (
    <article className={`pcard pcard--${variant} reveal`} style={{ '--d': `${(index % 6) * 60}ms` }}>
      <button className="pcard__hit" onClick={() => onOpen(p)} aria-label={`View ${p.name}`} />
      <div className="pcard__media">
        <Img src={p.image} alt={p.name} />
        <div className={`pcard__fact ${fact ? 'is-open' : ''}`} aria-hidden={!fact}>
          <span className="pcard__fact-k">Did you know?</span>
          <p>{p.funFact}</p>
        </div>
        {variant === 'tile' && p.tags?.[0] && <span className="chip chip--glass pcard__tag">{p.tags[0]}</span>}
      </div>
      <div className="pcard__body">
        <div className="pcard__top">
          <h3 className="pcard__name">{p.name}</h3>
          {variant === 'row' && p.tags?.[0] && <span className="pcard__tagline">{p.tags[0]}</span>}
        </div>
        <p className="pcard__desc">{p.description}</p>
        <div className="pcard__foot">
          <Price value={p.price} />
          <div className="pcard__btns">
            <button className={`mini ${fact ? 'is-on' : ''}`} onClick={() => setFact((f) => !f)}
              aria-label="Fun fact" aria-pressed={fact}>
              <Icon name={fact ? 'close' : 'info'} size={16} />
            </button>
            <button className={`mini mini--heart ${picked ? 'is-on' : ''}`} onClick={() => toggleQuick(p.id)}
              aria-label={picked ? 'Remove from my picks' : 'Add to my picks'} aria-pressed={picked}>
              <Icon name="heart" size={16} fill={picked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
