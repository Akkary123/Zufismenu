import { useEffect, useRef, useState } from 'react'
import Img from './Img.jsx'
import Icon from './Icon.jsx'
import Price from './Price.jsx'
import { categories } from '../data/menu.js'
import { usePicksCtx } from '../hooks/usePicks.js'
import { useScrollLock } from '../hooks/useReveal.js'

function Strength({ value }) {
  if (value == null) return null
  return (
    <div className="strength" aria-label={`Coffee strength ${value} of 5`}>
      <span className="strength__k">Strength</span>
      <span className="strength__beans">
        {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= value ? 'on' : ''} />)}
      </span>
    </div>
  )
}

export default function ProductSheet({ product: p, onClose }) {
  const open = !!p
  const [shown, setShown] = useState(null)
  const [sel, setSel] = useState({})
  const [added, setAdded] = useState(false)
  const [drag, setDrag] = useState(0)
  const start = useRef(null)
  const { add } = usePicksCtx()
  useScrollLock(open)

  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (p) {
      setShown(p); setSel({}); setAdded(false); setDrag(0)
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
      return () => cancelAnimationFrame(r)
    }
    setVisible(false)
  }, [p])

  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const pick = (opt, choice) =>
    setSel((s) => {
      if (!opt.multi) return { ...s, [opt.label]: s[opt.label] === choice ? undefined : choice }
      const cur = s[opt.label] || []
      return { ...s, [opt.label]: cur.includes(choice) ? cur.filter((c) => c !== choice) : [...cur, choice] }
    })

  const onAdd = () => {
    const clean = Object.fromEntries(Object.entries(sel).filter(([, v]) => v && (!Array.isArray(v) || v.length)))
    add(shown.id, clean)
    setAdded(true)
    setTimeout(onClose, 900)
  }

  // Swipe-down-to-close from the handle area.
  const onDown = (e) => { start.current = e.clientY }
  const onMove = (e) => { if (start.current != null) setDrag(Math.max(0, e.clientY - start.current)) }
  const onUp = () => { if (drag > 110) onClose(); start.current = null; setDrag(0) }

  if (!shown) return null
  const cat = categories.find((c) => c.id === shown.category)

  return (
    <div className={`sheet ${visible ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="sheet__scrim" onClick={onClose} />
      <div className="sheet__panel" role="dialog" aria-modal="true" aria-label={shown.name}
        style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
        onTransitionEnd={(e) => e.target === e.currentTarget && !open && setShown(null)}>
        <div className="sheet__grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span />
        </div>
        <button className="sheet__close iconbtn iconbtn--glass" onClick={onClose} aria-label="Close"><Icon name="close" /></button>

        <div className="sheet__scroll">
          <div className="sheet__hero">
            <Img src={shown.image.replace('w=900', 'w=1200')} alt={shown.name} eager />
            <div className="sheet__hero-shade" />
            <div className="sheet__hero-text">
              <span className="chip chip--glass">{cat?.icon} {cat?.name}</span>
              <h2>{shown.name}</h2>
            </div>
          </div>

          <div className="sheet__body">
            <div className="sheet__row">
              <Price value={shown.price} className="price--lg" />
              <Strength value={shown.strength} />
            </div>

            <p className="sheet__desc">{shown.description}</p>

            {shown.tags?.length > 0 && (
              <div className="tags">{shown.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            )}

            <div className="factbox">
              <div className="factbox__ico"><Icon name="spark" size={18} /></div>
              <div>
                <p className="factbox__k">Did you know?</p>
                <p className="factbox__t">{shown.funFact}</p>
              </div>
            </div>

            {shown.ingredients?.length > 0 && (
              <div className="block">
                <h4 className="block__k">What’s inside</h4>
                <ul className="ingredients">
                  {shown.ingredients.map((x) => <li key={x}>{x}</li>)}
                </ul>
                {shown.allergens && <p className="allergens">Contains: {shown.allergens.join(' · ')}</p>}
              </div>
            )}

            {shown.options?.length > 0 && (
              <div className="block">
                <h4 className="block__k">Make it yours <span className="muted">· optional</span></h4>
                {shown.options.map((o) => (
                  <div className="opt" key={o.label}>
                    <span className="opt__label">{o.label}{o.multi && <em> · choose any</em>}</span>
                    <div className="opt__choices">
                      {o.choices.map((ch) => {
                        const on = o.multi ? (sel[o.label] || []).includes(ch) : sel[o.label] === ch
                        return (
                          <button key={ch} className={`choice ${on ? 'is-on' : ''}`} onClick={() => pick(o, ch)} aria-pressed={on}>
                            {on && <Icon name="check" size={14} stroke={2.2} />}{ch}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="sample-note">Sample item for the concept demo. Final menu, ingredients &amp; prices to be confirmed by Zufi’s.</p>
          </div>
        </div>

        <div className="sheet__cta">
          <button className={`btn btn--dark btn--block ${added ? 'is-done' : ''}`} onClick={onAdd} disabled={added}>
            {added ? <><Icon name="check" size={18} stroke={2.2} /> Added to My Picks</> : <><Icon name="heart" size={18} /> Add to My Picks</>}
          </button>
          <p className="sheet__hint">Save your choice, then show it at the counter.</p>
        </div>
      </div>
    </div>
  )
}
