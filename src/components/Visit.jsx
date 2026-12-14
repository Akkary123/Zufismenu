import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { site } from '../data/site.js'

export default function Visit() {
  return (
    <section className="visit section" id="visit">
      <div className="container visit__grid">
        <div className="visit__info reveal">
          <p className="eyebrow">Come say hi</p>
          <h2 className="display">Visit <em>Zufi’s</em></h2>
          <p className="lead">Find us in {site.location}. Pull up a chair, the coffee’s on.</p>

          <ul className="contact">
            <li>
              <span className="contact__ico"><Icon name="pin" /></span>
              <div><b>Address</b><span>{site.location}</span></div>
            </li>
            <li>
              <span className="contact__ico"><Icon name="clock" /></span>
              <div>
                <b>Opening hours</b>
                {site.hours.map((h) => <span key={h.days}>{h.days} · <em className="tbc">{h.time}</em></span>)}
              </div>
            </li>
            <li>
              <span className="contact__ico"><Icon name="insta" /></span>
              <div><b>Instagram</b><a href={site.instagramUrl} target="_blank" rel="noreferrer">@{site.instagram}</a></div>
            </li>
            {site.phone && (
              <li>
                <span className="contact__ico"><Icon name="phone" /></span>
                <div><b>Call</b><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></div>
              </li>
            )}
          </ul>

          <div className="visit__btns">
            <a className="btn btn--dark" href={site.mapsUrl} target="_blank" rel="noreferrer"><Icon name="pin" size={18} /> Get directions</a>
            <a className="btn btn--ghost" href={site.instagramUrl} target="_blank" rel="noreferrer"><Icon name="insta" size={18} /> Follow us</a>
          </div>
        </div>

        <div className="visit__map reveal">
          <iframe title="Map of Kfarhata, Zgharta" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="map-pin" href={site.mapsUrl} target="_blank" rel="noreferrer">
            <Logo size={44} />
            <span><b>Zufi’s Café Lounge</b><small>Open in Google Maps</small></span>
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>

      <a className="insta-band reveal" href={site.instagramUrl} target="_blank" rel="noreferrer">
        <span className="insta-band__ico"><Icon name="insta" size={26} /></span>
        <span className="insta-band__txt">
          <small>Share your moment</small>
          <b>@{site.instagram}</b>
        </span>
        <span className="insta-band__cta">Follow <Icon name="arrow" size={16} /></span>
      </a>
    </section>
  )
}
