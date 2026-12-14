import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { site, heroImage } from '../data/site.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__media">
        <img src={heroImage} alt="A freshly made cup of coffee surrounded by roasted beans" fetchpriority="high" />
      </div>
      <div className="hero__veil" />
      <div className="hero__grain" />

      <div className="hero__content">
        <div className="hero__logo"><Logo size={132} ring /></div>
        <p className="eyebrow hero__eyebrow">
          <span className="eyebrow__line" /> {site.location.split(',').slice(0, 2).join(' · ')} <span className="eyebrow__line" />
        </p>
        <h1 className="hero__title">
          <span className="hero__word">Zufi’s</span>
          <span className="hero__sub">Café Lounge</span>
        </h1>
        <p className="hero__tagline">{site.tagline}</p>
        <a href="#menu" className="btn btn--cream hero__cta">
          Explore Our Menu <Icon name="arrow" size={18} />
        </a>
      </div>

      <a href="#welcome" className="hero__scroll" aria-label="Scroll down">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  )
}
