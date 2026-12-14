import { useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import Icon from './Icon.jsx'
import { categories, byCategory } from '../data/menu.js'

const OFFSET = 128 // header + sticky category bar

export default function Menu({ onOpen, onSearch }) {
  const [active, setActive] = useState(categories[0].id)
  const navRef = useRef(null)
  const lock = useRef(false)

  // Scroll-spy: highlight the category currently on screen.
  useEffect(() => {
    const on = () => {
      if (lock.current) return
      let cur = categories[0].id
      for (const c of categories) {
        const el = document.getElementById(`cat-${c.id}`)
        if (el && el.getBoundingClientRect().top - OFFSET - 40 <= 0) cur = c.id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Keep the active chip visible in the horizontal bar.
  useEffect(() => {
    const chip = navRef.current?.querySelector(`[data-id="${active}"]`)
    const bar = navRef.current
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  const go = (id) => {
    const el = document.getElementById(`cat-${id}`)
    if (!el) return
    setActive(id)
    lock.current = true
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - OFFSET + 8, behavior: 'smooth' })
    setTimeout(() => (lock.current = false), 900)
  }

  return (
    <section className="menu section" id="menu">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow">The Menu</p>
          <h2 className="display">Sip, taste &amp; <em>discover</em></h2>
          <p className="lead lead--center">Tap any item for details, fun facts and ways to make it yours.</p>
          <button className="searchbar" onClick={onSearch}>
            <Icon name="search" size={18} /> <span>Search drinks, desserts, ingredients…</span>
          </button>
        </div>
      </div>

      <div className="catnav">
        <div className="catnav__track" ref={navRef} role="tablist" aria-label="Menu categories">
          {categories.map((c) => (
            <button key={c.id} data-id={c.id} role="tab" aria-selected={active === c.id}
              className={`catnav__chip ${active === c.id ? 'is-active' : ''}`} onClick={() => go(c.id)}>
              <span className="catnav__ico" aria-hidden="true">{c.icon}</span>{c.short}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        {categories.map((c, ci) => {
          const items = byCategory(c.id)
          if (!items.length) return null
          return (
            <div className="cat" id={`cat-${c.id}`} key={c.id}>
              <header className="cat__head reveal">
                <span className="cat__num">{String(ci + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="cat__title">{c.name}</h3>
                  <p className="cat__blurb">{c.blurb}</p>
                </div>
                <span className="cat__count">{items.length} items</span>
              </header>
              <div className="pgrid">
                {items.map((p, i) => <ProductCard key={p.id} product={p} onOpen={onOpen} index={i} />)}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
