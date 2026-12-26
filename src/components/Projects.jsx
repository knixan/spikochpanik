import { useState } from 'react'
import { projects } from '../data.js'

const filters = ['Alla', ...new Set(projects.map((p) => p.type))]

export default function Projects() {
  const [filter, setFilter] = useState('Alla')
  const shown = projects.filter((p) => filter === 'Alla' || p.type === filter)
  return (
    <section className="band ink" id="projekt">
      <div className="wrap">
        <div className="head">
          <h2>Jobb vi gärna visar upp</h2>
          <p>Exempelprojekt till den här mockupen. Flera av bilderna är AI-genererade.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrera projekt">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className={filter === 'Alla' ? 'projects all' : 'projects'}>
          {shown.map((p) => (
            <figure key={p.title}>
              <img src={p.image} alt={p.alt} loading="lazy" />
              <figcaption><h3>{p.title}</h3><p>{p.text}</p><span>{p.place}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
