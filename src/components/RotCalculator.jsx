import { useState } from 'react'

const RATE = 0.3
const MAX_PER_PERSON = 50000
const kr = (n) => `${Math.round(n).toLocaleString('sv-SE')} kr`

function Slider({ id, label, value, onChange, max }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label} <output htmlFor={id}>{kr(value)}</output></label>
      <input id={id} className="nail nail-blue" type="range" min="0" max={max} step="5000" value={value}
        style={{ '--fill': `${(value / max) * 100}%` }} aria-valuetext={kr(value)}
        onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  )
}

export default function RotCalculator() {
  const [work, setWork] = useState(120000)
  const [material, setMaterial] = useState(80000)
  const [owners, setOwners] = useState(1)

  const total = work + material
  const cap = MAX_PER_PERSON * owners
  const deduction = Math.min(work * RATE, cap)
  const capped = work * RATE > cap
  const share = (n) => (total ? `${(n / total) * 100}%` : '0%')

  return (
    <section className="band yellow" id="rot">
      <div className="wrap rot">
        <div>
          <h2>Räkna på ROT-avdraget</h2>
          <p>Du betalar 30 procent mindre för arbetet. Avdraget syns direkt på fakturan och vi sköter ansökan till Skatteverket.</p>
          <Slider id="rot-arbete" label="Arbete inklusive moms" value={work} onChange={setWork} max={500000} />
          <Slider id="rot-material" label="Material inklusive moms" value={material} onChange={setMaterial} max={500000} />
          <fieldset className="field">
            <legend>Hur många äger bostaden?</legend>
            <div className="segment">
              {[1, 2].map((n) => (
                <label key={n}>
                  <input type="radio" name="owners" checked={owners === n} onChange={() => setOwners(n)} />
                  <span>{n === 1 ? 'En person' : 'Två personer'}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="receipt" aria-live="polite">
          <p>Du betalar ungefär</p>
          <p className="receipt-sum">{kr(total - deduction)}</p>
          <div className="bar" aria-hidden="true">
            <i style={{ width: share(material) }} />
            <i style={{ width: share(work - deduction) }} />
            <i style={{ width: share(deduction) }} />
          </div>
          <dl>
            <div><dt><i />Material</dt><dd>{kr(material)}</dd></div>
            <div><dt><i />Arbete efter avdrag</dt><dd>{kr(work - deduction)}</dd></div>
            <div><dt><i />ROT-avdrag</dt><dd>−{kr(deduction)}</dd></div>
          </dl>
          <p className="small">
            {capped
              ? `Du har nått taket på ${kr(cap)} för ${owners === 1 ? 'en person' : 'två personer'} och år. `
              : `Taket är ${kr(cap)} per år för ${owners === 1 ? 'en person' : 'två personer'}. `}
            Uträkningen gäller 2026 års regler och förutsätter att du har skatt att dra av mot.
          </p>
          <p className="small rot-note">
            <strong>Ger inte ROT:</strong> nybyggda fristående hus, till exempel garage eller gäststuga, samt om- och
            tillbyggnad av småhus som är yngre än fem år. Vi kontrollerar vad som gäller innan offerten.
          </p>
        </div>
      </div>
    </section>
  )
}
