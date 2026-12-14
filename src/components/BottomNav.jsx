import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const items = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'menu', label: 'Menu', icon: 'cup' },
  { id: 'fridge', label: 'Fridge', icon: 'fridge' },
  { id: 'discover', label: 'Discover', icon: 'spark' },
  { id: 'visit', label: 'Visit', icon: 'pin' },
]

export default function BottomNav() {
  const [active, setActive] = useState('home')
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      setShow(window.scrollY > 240)
      let cur = 'home'
      for (const it of items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = it.id
      }
      setActive(cur)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <nav className={`bnav ${show ? 'is-shown' : ''}`} aria-label="Quick navigation">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} className={active === it.id ? 'is-active' : ''}>
          <Icon name={it.icon} size={21} />
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  )
}
