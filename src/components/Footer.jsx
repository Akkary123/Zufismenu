import Logo from './Logo.jsx'
import { site } from '../data/site.js'

export default function Footer({ onQR }) {
  return (
    <footer className="footer">
      <Logo size={86} />
      <p className="footer__tag">{site.tagline}</p>
      <nav className="footer__nav">
        <a href="#menu">Menu</a><a href="#fridge">Fridge</a><a href="#discover">Discover</a><a href="#visit">Visit</a>
        <button onClick={onQR}>Menu QR</button>
      </nav>
      <p className="footer__fine">
        Digital menu concept prepared for Zufi’s Café Lounge · {site.location}.<br />
        Products, photography &amp; prices shown are samples, pending confirmation.
      </p>
    </footer>
  )
}
