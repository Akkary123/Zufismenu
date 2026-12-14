import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import Img from './Img.jsx'
import Price from './Price.jsx'
import { visibleProducts, categories } from '../data/menu.js'
import { useScrollLock } from '../hooks/useReveal.js'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const suggestions = ['Latte', 'Iced', 'Matcha', 'Chocolate', 'Cardamom', 'Cheesecake', 'Oat']

export default function SearchOverlay({ open, onClose, onOpen }) {
  const [q, setQ] = useState('')
  const input = useRef(null)
  useScrollLock(open)

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 250)
    else setQ('')
  }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const results = useMemo(() => {
    const t = norm(q.trim())
    if (!t) return []
    return visibleProducts.filter((p) => {
      const cat = categories.find((c) => c.id === p.category)?.name || ''
      const hay = norm([p.name, p.description, cat, ...(p.tags || []), ...(p.ingredients || [])].join(' '))
      return t.split(/\s+/).every((w) => hay.includes(w))
    })
  }, [q])

  return (
    <div className={`search ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="search__bar">
        <Icon name="search" />
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the menu…"
          aria-label="Search the menu" enterKeyHint="search" />
        {q && <button className="search__clear" onClick={() => setQ('')} aria-label="Clear">Clear</button>}
        <button className="iconbtn" onClick={onClose} aria-label="Close search"><Icon name="close" /></button>
      </div>

      <div className="search__body">
        {!q && (
          <div className="search__empty">
            <p className="eyebrow">Try</p>
            <div className="tags">
              {suggestions.map((s) => <button className="chip chip--btn" key={s} onClick={() => setQ(s)}>{s}</button>)}
            </div>
            <p className="eyebrow" style={{ marginTop: 28 }}>Browse</p>
            <div className="search__cats">
              {categories.map((c) => (
                <a key={c.id} href={`#cat-${c.id}`} onClick={onClose}><span>{c.icon}</span>{c.name}</a>
              ))}
            </div>
          </div>
        )}
        {q && (
          <>
            <p className="search__count">{results.length} {results.length === 1 ? 'result' : 'results'}</p>
            <ul className="search__list">
              {results.map((p, i) => (
                <li key={p.id} style={{ '--d': `${i * 35}ms` }}>
                  <button onClick={() => onOpen(p)}>
                    <Img src={p.image} alt="" />
                    <span className="search__txt">
                      <b>{p.name}</b>
                      <small>{categories.find((c) => c.id === p.category)?.name}</small>
                    </span>
                    <Price value={p.price} />
                  </button>
                </li>
              ))}
            </ul>
            {!results.length && <p className="search__none">Nothing found for “{q}”. Try another word, or ask our team!</p>}
          </>
        )}
      </div>
    </div>
  )
}
