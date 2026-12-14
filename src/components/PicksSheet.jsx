import { useState } from 'react'
import Icon from './Icon.jsx'
import Img from './Img.jsx'
import Price from './Price.jsx'
import { products } from '../data/menu.js'
import { usePicksCtx } from '../hooks/usePicks.js'
import { useScrollLock } from '../hooks/useReveal.js'

const fmt = (opts) => Object.entries(opts).map(([k, v]) => (Array.isArray(v) ? v.join(', ') : v)).join(' · ')

export default function PicksSheet({ open, onClose, onBrowse }) {
  const { picks, setQty, clear, count } = usePicksCtx()
  const [counter, setCounter] = useState(false)
  useScrollLock(open)
  const items = picks.map((x) => ({ ...x, p: products.find((p) => p.id === x.id) })).filter((x) => x.p)

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="sheet__scrim" onClick={onClose} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="My picks">
        <div className="drawer__head">
          <div>
            <p className="eyebrow">My Picks</p>
            <h3 className="h3">{count ? `${count} item${count > 1 ? 's' : ''} saved` : 'Nothing saved yet'}</h3>
          </div>
          <button className="iconbtn" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        </div>

        {!items.length && (
          <div className="drawer__empty">
            <span className="drawer__heart"><Icon name="heart" size={34} /></span>
            <p>Tap the heart on anything you like. Your picks stay on your phone, ready to show at the counter.</p>
            <button className="btn btn--dark" onClick={() => { onClose(); onBrowse() }}>Browse the menu</button>
          </div>
        )}

        {items.length > 0 && (
          <>
            <ul className="picks">
              {items.map(({ key, p, options, qty }) => (
                <li key={key} className="pick">
                  <Img src={p.image} alt="" />
                  <div className="pick__txt">
                    <b>{p.name}</b>
                    {Object.keys(options).length > 0 && <small>{fmt(options)}</small>}
                    <Price value={p.price} />
                  </div>
                  <div className="qty">
                    <button onClick={() => setQty(key, qty - 1)} aria-label="Less"><Icon name={qty === 1 ? 'close' : 'minus'} size={14} /></button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(key, qty + 1)} aria-label="More"><Icon name="plus" size={14} /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <button className="btn btn--dark btn--block" onClick={() => setCounter(true)}>
                <Icon name="share" size={18} /> Show at the counter
              </button>
              <button className="linkbtn" onClick={clear}>Clear list</button>
            </div>
          </>
        )}
      </aside>

      {counter && (
        <div className="counter" onClick={() => setCounter(false)}>
          <div className="counter__card" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">Hi Zufi’s team, I’d like:</p>
            <ul>
              {items.map(({ key, p, options, qty }) => (
                <li key={key}><b>{qty}×</b><span>{p.name}{Object.keys(options).length > 0 && <small>{fmt(options)}</small>}</span></li>
              ))}
            </ul>
            <button className="btn btn--dark btn--block" onClick={() => setCounter(false)}>Done</button>
          </div>
        </div>
      )}
    </div>
  )
}
