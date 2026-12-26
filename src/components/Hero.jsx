import duo from '../assets/duo.webp'
import { company, services } from '../data.js'
import Icon from './Icon.jsx'

export default function Hero({ onPick }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1><span>Vi står för spiken.</span> <span>Du slipper <em className="brush">paniken.</em></span></h1>
          <p>
            Snickare i Mjölby för altan, fönster, kök, tillbyggnad och tak. Vi skämtar gärna på fikarasten,
            men aldrig med måttbandet.
          </p>
          <div className="actions">
            <a className="btn btn-blue" href="#kontakt">Begär kostnadsfri offert <Icon name="arrow" size={20} /></a>
            <a className="btn btn-line" href={company.phoneHref}><Icon name="phone" size={20} /> {company.phone}</a>
          </div>
        </div>
        <img className="hero-duo" src={duo} width="1195" height="600" fetchPriority="high"
          alt="Tecknade snickarna Spik, som ler och håller en hammare, och Panik, som svettas och kramar en planka" />
      </div>
      <div className="wrap plank-wrap">
        <div className="plank">
          <i className="screw" /><i className="screw" /><i className="screw" /><i className="screw" />
          <h2>Vad behöver du hjälp med?</h2>
          <div className="plank-links">
            {services.map((s) => (
              <a key={s.id} href="#offert" onClick={() => onPick(s.id)}>
                <Icon name={s.icon} size={28} /> {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <ul className="wrap facts">
        <li><Icon name="check" size={20} /> Skriftlig offert</li>
        <li><Icon name="check" size={20} /> ROT-avdrag direkt på fakturan</li>
        <li><Icon name="check" size={20} /> Dokumenterad egenkontroll</li>
        <li><Icon name="check" size={20} /> Ansvarsförsäkrade</li>
      </ul>
    </section>
  )
}
