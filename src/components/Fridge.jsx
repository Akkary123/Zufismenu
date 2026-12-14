import { useState } from 'react'
import ProductCard from './ProductCard.jsx'
import Icon from './Icon.jsx'
import { fridgeShelves, byShelf } from '../data/menu.js'

export default function Fridge({ onOpen }) {
  const [shelf, setShelf] = useState('all')
  const shelves = fridgeShelves.filter((s) => byShelf(s.id).length)
  const shown = shelf === 'all' ? shelves : shelves.filter((s) => s.id === shelf)

  return (
    <section className="fridge section" id="fridge">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow eyebrow--light">The display case</p>
          <h2 className="display display--light">Fresh From <em>Our Fridge</em></h2>
          <p className="lead lead--center lead--light">
            Cakes, pastries, chilled bottles and light bites. Browse the case before you reach the counter.
          </p>
          <div className="fridge__temp"><Icon name="snow" size={16} /> Kept chilled · restocked daily</div>
        </div>

        <div className="fridge__tabs reveal" role="tablist">
          {[{ id: 'all', name: 'Everything' }, ...shelves].map((s) => (
            <button key={s.id} role="tab" aria-selected={shelf === s.id}
              className={`fridge__tab ${shelf === s.id ? 'is-active' : ''}`} onClick={() => setShelf(s.id)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="fridge__case container">
        <div className="fridge__glass" aria-hidden="true" />
        {shown.map((s) => (
          <div className="shelf" key={s.id}>
            <div className="shelf__label">
              <span className="shelf__name">{s.name}</span>
              <span className="shelf__note">{s.note}</span>
            </div>
            <div className="shelf__rail">
              {byShelf(s.id).map((p, i) => (
                <ProductCard key={p.id} product={p} onOpen={onOpen} variant="tile" index={i} />
              ))}
            </div>
            <div className="shelf__edge" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  )
}
