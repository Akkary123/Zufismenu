import Img from './Img.jsx'
import Icon from './Icon.jsx'
import { featured, categories } from '../data/menu.js'

const catName = (id) => categories.find((c) => c.id === id)?.short

export default function Featured({ onOpen }) {
  return (
    <section className="featured section section--tight">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Start here</p>
          <h2 className="display display--sm">House favourites</h2>
        </div>
      </div>
      <div className="rail reveal" role="list">
        {featured.map((p, i) => (
          <button role="listitem" className="feature-card" key={p.id} onClick={() => onOpen(p)} style={{ '--d': `${i * 70}ms` }}>
            <Img src={p.image} alt={p.name} className="feature-card__img" />
            <div className="feature-card__shade" />
            <div className="feature-card__body">
              <span className="chip chip--glass">{catName(p.category)}</span>
              <h3>{p.name}</h3>
              <span className="feature-card__more">Discover <Icon name="arrow" size={14} /></span>
            </div>
          </button>
        ))}
        <span className="rail__end" aria-hidden="true" />
      </div>
    </section>
  )
}
