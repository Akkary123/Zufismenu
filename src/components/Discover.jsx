import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import Img from './Img.jsx'
import { coffeeGuide, origins, matchaFacts, quickFacts } from '../data/discover.js'
import { visibleProducts } from '../data/menu.js'

function CoffeeCompare() {
  const [i, setI] = useState(3)
  const d = coffeeGuide[i]
  const total = d.layers.reduce((n, l) => n + l.h, 0)
  // Glass fill height scales with the drink size.
  const fill = { espresso: 28, macchiato: 34, cortado: 56, cappuccino: 76, flatwhite: 70, latte: 92 }[d.id]
  return (
    <div className="compare card-surface reveal">
      <div className="compare__head">
        <p className="eyebrow">Coffee 101</p>
        <h3 className="h3">Espresso, cortado, cappuccino… what’s the difference?</h3>
      </div>
      <div className="compare__tabs" role="tablist">
        {coffeeGuide.map((c, n) => (
          <button key={c.id} role="tab" aria-selected={i === n} className={`pill ${i === n ? 'is-on' : ''}`} onClick={() => setI(n)}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="compare__stage">
        <div className="glass">
          <div className="glass__fill" style={{ height: `${fill}%` }}>
            {[...d.layers].reverse().map((l) => (
              <div key={l.part} className="glass__layer" style={{ flexGrow: l.h / total, background: l.c }}>
                <span>{l.part}</span>
              </div>
            ))}
          </div>
          <div className="glass__shine" />
        </div>
        <div className="compare__info" key={d.id}>
          <span className="compare__size">{d.size}</span>
          <h4>{d.name}</h4>
          <p>{d.note}</p>
          <ul className="compare__legend">
            {d.layers.map((l) => (
              <li key={l.part}><i style={{ background: l.c }} />{l.part}<b>{Math.round((l.h / total) * 100)}%</b></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="compare__fine">Ratios are approximate. Every café pours a little differently.</p>
    </div>
  )
}

function Origins() {
  const [open, setOpen] = useState('ethiopia')
  return (
    <div className="origins reveal">
      <div className="section-head">
        <p className="eyebrow">Bean to cup</p>
        <h3 className="h3">Where coffee comes from</h3>
      </div>
      <div className="accordion">
        {origins.map((o, n) => {
          const on = open === o.id
          return (
            <div className={`acc ${on ? 'is-open' : ''}`} key={o.id}>
              <button className="acc__btn" onClick={() => setOpen(on ? null : o.id)} aria-expanded={on}>
                <span className="acc__num">{String(n + 1).padStart(2, '0')}</span>
                <span className="acc__title">{o.region}<small>{o.label}</small></span>
                <Icon name="down" className="acc__chev" />
              </button>
              <div className="acc__panel"><div>
                <p className="acc__notes">{o.notes}</p>
                <p>{o.story}</p>
              </div></div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function MatchaFlip() {
  const [flipped, setFlipped] = useState({})
  return (
    <div className="matcha reveal">
      <div className="section-head">
        <p className="eyebrow">Matcha moments</p>
        <h3 className="h3">Tap a card to reveal</h3>
      </div>
      <div className="flips">
        {matchaFacts.map((f, n) => (
          <button key={n} className={`flip ${flipped[n] ? 'is-flipped' : ''}`} onClick={() => setFlipped((s) => ({ ...s, [n]: !s[n] }))}
            aria-pressed={!!flipped[n]}>
            <span className="flip__inner">
              <span className="flip__face flip__front"><span className="flip__leaf">🍵</span>{f.q}</span>
              <span className="flip__face flip__back">{f.a}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Surprise({ onOpen }) {
  const drinks = useMemo(() => visibleProducts.filter((p) => ['hot', 'iced', 'specialty', 'matcha', 'juices'].includes(p.category)), [])
  const [pick, setPick] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const spin = () => {
    if (spinning) return
    setSpinning(true)
    let n = 0
    const t = setInterval(() => {
      setPick(drinks[Math.floor(Math.random() * drinks.length)])
      if (++n > 11) { clearInterval(t); setSpinning(false) }
    }, 85)
  }
  return (
    <div className="surprise reveal">
      <div className="surprise__text">
        <p className="eyebrow eyebrow--light">Can’t decide?</p>
        <h3 className="h3 h3--light">Let Zufi’s choose for you.</h3>
        <button className="btn btn--cream" onClick={spin} disabled={spinning}>
          <Icon name="dice" size={18} /> {pick ? 'Try another' : 'Surprise me'}
        </button>
      </div>
      <div className={`surprise__card ${pick ? 'has-pick' : ''} ${spinning ? 'is-spinning' : ''}`}>
        {pick ? (
          <button className="surprise__result" onClick={() => !spinning && onOpen(pick)}>
            <Img src={pick.image} alt={pick.name} />
            <span className="surprise__name">{pick.name}</span>
            {!spinning && <span className="surprise__go">See details <Icon name="arrow" size={14} /></span>}
          </button>
        ) : (
          <span className="surprise__empty">?</span>
        )}
      </div>
    </div>
  )
}

export default function Discover({ onOpen }) {
  return (
    <section className="discover section" id="discover">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow">Discover</p>
          <h2 className="display">More than a <em>menu</em></h2>
          <p className="lead lead--center">Little stories behind what’s in your cup. Take a minute, learn something new.</p>
        </div>

        <div className="quickfacts">
          {quickFacts.map((q, n) => (
            <div className="qf reveal" key={q.title} style={{ '--d': `${n * 80}ms` }}>
              <span className="qf__ico">{q.icon}</span>
              <h4>{q.title}</h4>
              <p>{q.text}</p>
            </div>
          ))}
        </div>

        <CoffeeCompare />
        <div className="discover__split">
          <Origins />
          <MatchaFlip />
        </div>
        <Surprise onOpen={onOpen} />
      </div>
    </section>
  )
}
