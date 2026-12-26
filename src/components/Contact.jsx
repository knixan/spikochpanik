import { useEffect, useRef, useState } from 'react'
import { areas, company, services } from '../data.js'
import Icon from './Icon.jsx'

const empty = { name: '', phone: '', email: '', place: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Skriv ditt namn så vi vet vem vi ska fråga efter.'
  if (!v.phone.trim() && !v.email.trim()) e.phone = 'Fyll i telefon eller e-post så att vi kan svara.'
  else if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 7) e.phone = 'Numret ser för kort ut. Kontrollera siffrorna.'
  if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Adressen ska se ut som namn@exempel.se.'
  if (!v.message.trim()) e.message = 'Berätta kort vad du vill ha gjort.'
  return e
}

export default function Contact({ service, onService, panic, onClearPanic }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const sentRef = useRef(null)

  // Tacket är kortare än formuläret, så på mobil hamnar det annars ovanför skärmen.
  useEffect(() => {
    if (!sent) return
    sentRef.current.scrollIntoView({ block: 'start' })
    sentRef.current.focus({ preventScroll: true })
  }, [sent])

  const set = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (Object.keys(errors).length) setErrors(validate(next))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) formRef.current.elements[first].focus()
    else setSent(true)
  }

  const reset = () => { setValues(empty); setErrors({}); onService(''); onClearPanic(); setSent(false) }

  const props = (name) => ({
    id: `f-${name}`, name, value: values[name], onChange: set,
    'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `e-${name}` : undefined,
  })
  const error = (name) => errors[name] && <p className="error" id={`e-${name}`}>{errors[name]}</p>

  return (
    <section className="band blue" id="kontakt">
      <div className="wrap contact">
        <div>
          <h2>Berätta vad du vill få gjort</h2>
          <p>Du får svar inom två arbetsdagar. Hembesök och offert kostar ingenting i vårt område.</p>
          <ul className="contact-list">
            <li><Icon name="phone" /> <a href={company.phoneHref}>{company.phone}</a></li>
            <li><Icon name="alert" /> <a href={company.urgentHref}>{company.urgentPhone}</a> vid akuta skador</li>
            <li><Icon name="mail" /> <a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Icon name="pin" /> {company.address}</li>
            <li><Icon name="clock" /> {company.hours}</li>
          </ul>
          <h3>Här jobbar vi</h3>
          <p>{areas.slice(0, -1).join(', ')} och {areas.at(-1)}. Bor du strax utanför? Fråga ändå.</p>
        </div>

        {sent ? (
          <div className="form sent" id="offert" role="status" tabIndex={-1} ref={sentRef}>
            <span className="badge"><Icon name="check" size={32} /></span>
            <h3>Tack {values.name.trim().split(' ')[0]}, spiken är slagen!</h3>
            <p>I en riktig version hade vi nu fått din förfrågan. Det här är en designmockup, så inget har skickats eller sparats.</p>
            <button className="btn btn-blue" type="button" onClick={reset}>Fyll i en ny förfrågan</button>
          </div>
        ) : (
          <form className="form" id="offert" ref={formRef} onSubmit={submit} noValidate>
            {panic && (
              <p className="panic-tag">
                <span>Paniknivå: <strong>{panic.label}</strong></span>
                <button type="button" onClick={onClearPanic} aria-label="Ta bort paniknivå"><Icon name="close" size={18} /></button>
              </p>
            )}
            <div className="field">
              <label htmlFor="f-service">Vad gäller det?</label>
              <select id="f-service" value={service} onChange={(e) => onService(e.target.value)}>
                <option value="">Välj tjänst (valfritt)</option>
                {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-name">Namn</label>
              <input type="text" autoComplete="name" {...props('name')} />
              {error('name')}
            </div>
            <div className="field half">
              <label htmlFor="f-phone">Telefon</label>
              <input type="tel" autoComplete="tel" {...props('phone')} />
              {error('phone')}
            </div>
            <div className="field half">
              <label htmlFor="f-email">E-post</label>
              <input type="email" autoComplete="email" {...props('email')} />
              {error('email')}
            </div>
            <div className="field">
              <label htmlFor="f-place">Ort (valfritt)</label>
              <input type="text" autoComplete="address-level2" list="orter" {...props('place')} />
              <datalist id="orter">{areas.map((a) => <option key={a} value={a} />)}</datalist>
            </div>
            <div className="field">
              <label htmlFor="f-message">Beskriv jobbet</label>
              <textarea rows="4" placeholder="Till exempel: altan i söderläge, ungefär 5 × 4 meter" {...props('message')} />
              {error('message')}
            </div>
            <button className="btn btn-blue" type="submit">Skicka förfrågan</button>
            <p className="small">Mockup: formuläret kontrolleras men skickas ingenstans.</p>
          </form>
        )}
      </div>
    </section>
  )
}
