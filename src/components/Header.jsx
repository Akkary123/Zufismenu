import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { usePicksCtx } from '../hooks/usePicks.js'

export default function Header({ onSearch, onPicks, onQR }) {
  const [solid, setSolid] = useState(false)
  const { count } = usePicksCtx()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`header ${solid ? 'header--solid' : ''}`}>
      <a href="#home" className="header__brand" aria-label="Back to top">
        <Logo size={38} />
        <span className="header__name">Zufi’s <em>Café Lounge</em></span>
      </a>
      <nav className="header__links" aria-label="Sections">
        <a href="#menu">Menu</a>
        <a href="#fridge">Fridge</a>
        <a href="#discover">Discover</a>
        <a href="#visit">Visit</a>
      </nav>
      <div className="header__actions">
        <button className="iconbtn hide-sm" onClick={onQR} aria-label="Show menu QR code"><Icon name="qr" /></button>
        <button className="iconbtn" onClick={onSearch} aria-label="Search the menu"><Icon name="search" /></button>
        <button className="iconbtn" onClick={onPicks} aria-label={`My picks (${count})`}>
          <Icon name="heart" />
          {count > 0 && <span className="badge" key={count}>{count}</span>}
        </button>
      </div>
    </header>
  )
}
