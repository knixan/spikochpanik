import { useState } from 'react'
import spik from '../assets/spik.webp'
import panik from '../assets/panik.webp'
import { company, panicLevels } from '../data.js'
import Icon from './Icon.jsx'

export default function PanicMeter({ onPanic }) {
  const [level, setLevel] = useState(3)
  const current = panicLevels[level]
  const max = panicLevels.length - 1

  return (
    <section className="band blue meter" id="panikmataren">
      <div className="wrap meter-grid">
        <div className="meter-faces" data-level={level} aria-hidden="true">
          <img className={level < 2 ? 'on' : ''} src={spik} alt="" loading="lazy" />
          <img className={level >= 2 ? 'on' : ''} src={panik} alt="" loading="lazy" />
        </div>
        <div className="meter-panel">
          <h2>Hur mycket panik är det?</h2>
          <p>Dra i spiken så säger vi vad du ska göra, och hur snabbt vi kommer.</p>
          <label className="sr-only" htmlFor="panik">Paniknivå</label>
          <input id="panik" className="nail" type="range" min="0" max={max} step="1" value={level}
            style={{ '--fill': `${(level / max) * 100}%` }} aria-valuetext={current.label}
            onChange={(e) => setLevel(Number(e.target.value))} />
          <div className="meter-scale" aria-hidden="true"><span>Lugnt</span><span>Full panik</span></div>
          <div className="meter-result" aria-live="polite">
            <p className="meter-label">{current.label}</p>
            <blockquote>”{current.quote}”</blockquote>
            <p>{current.advice}</p>
            <ul className="checks">
              {current.todo.map((t) => <li key={t}><Icon name="check" size={20} /> {t}</li>)}
            </ul>
            {current.urgent
              ? <a className="btn btn-yellow" href={company.urgentHref}><Icon name="phone" size={20} /> Ring jouren {company.urgentPhone}</a>
              : <a className="btn btn-yellow" href="#offert" onClick={() => onPanic(current)}>{current.answer} <Icon name="arrow" size={20} /></a>}
          </div>
        </div>
      </div>
    </section>
  )
}
