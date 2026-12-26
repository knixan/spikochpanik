import { services } from '../data.js'
import Icon from './Icon.jsx'

export default function Services({ onPick }) {
  return (
    <section className="band" id="tjanster">
      <div className="wrap">
        <div className="head">
          <h2>Det här snickrar vi</h2>
          <p>Från en kärvande dörr till ett helt nytt rum. Är du osäker på var ditt jobb hör hemma, fråga ändå.</p>
        </div>
        <div className="services">
          {services.map((s) => (
            <article key={s.id} className="service">
              <div className="service-img">
                <img src={s.image} alt={s.alt} loading="lazy" />
                <span className="badge"><Icon name={s.icon} size={28} /></span>
              </div>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <p className="service-fact"><Icon name="check" size={18} /> {s.fact}</p>
              <a className="link" href="#offert" onClick={() => onPick(s.id)} aria-label={`Fråga om ${s.name.toLowerCase()}`}>
                Fråga om det här <Icon name="arrow" size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
