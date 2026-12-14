import Img from './Img.jsx'
import { loungeImage, site } from '../data/site.js'

const pillars = [
  { k: 'Sip', t: 'Carefully made coffee, matcha and fresh juices.' },
  { k: 'Chill', t: 'A warm lounge to slow down, meet friends or work.' },
  { k: 'Enjoy', t: 'Cakes, pastries and treats fresh from the fridge.' },
]

export default function Intro() {
  return (
    <section className="intro section" id="welcome">
      <div className="container intro__grid">
        <div className="intro__text reveal">
          <p className="eyebrow">Welcome to Zufi’s</p>
          <h2 className="display">
            A cozy corner of <em>Kfarhata</em> for good coffee &amp; slow moments.
          </h2>
          <p className="lead">
            Step in, take a look around, peek into the fridge and pick what speaks to you. Whether it’s a quick espresso
            on the way or a long afternoon with friends, Zufi’s is made for lingering a little longer.
          </p>
          <div className="pillars">
            {pillars.map((p, i) => (
              <div className="pillar reveal" style={{ '--d': `${i * 90}ms` }} key={p.k}>
                <span className="pillar__k">{p.k}</span>
                <span className="pillar__t">{p.t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="intro__media reveal">
          <Img src={loungeImage} alt="A warm café counter with pendant lights" className="intro__img" />
          <div className="intro__stamp">
            <span>Est. in</span>
            <strong>{site.location.split(',')[1].trim()}</strong>
            <span>North Lebanon</span>
          </div>
        </div>
      </div>
    </section>
  )
}
