import { useEffect, useState } from 'react'
import logo from '../assets/logo-small.webp'
import { company, nav } from '../data.js'
import Icon from './Icon.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span><Icon name="clock" size={16} /> {company.hours}</span>
          <a href={`mailto:${company.email}`}><Icon name="mail" size={16} /> {company.email}</a>
          <a className="topbar-urgent" href={company.urgentHref}><Icon name="alert" size={16} /> Panik? Ring {company.urgentPhone}</a>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Spik & Panik, till startsidan">
            <img src={logo} alt="" width="260" height="257" />
            <span>Snickare i Mjölby</span>
          </a>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="huvudmeny" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} /> {open ? 'Stäng' : 'Meny'}
          </button>
          <nav id="huvudmeny" className={open ? 'nav open' : 'nav'} aria-label="Huvudmeny">
            {nav.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a className="btn btn-blue" href="#kontakt" onClick={() => setOpen(false)}>Begär offert</a>
          </nav>
        </div>
      </header>
    </>
  )
}
