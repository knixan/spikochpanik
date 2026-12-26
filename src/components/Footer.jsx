import logo from '../assets/logo.webp'
import { company, nav } from '../data.js'
import Icon from './Icon.jsx'

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <img src={logo} alt="Spik & Panik" width="760" height="752" loading="lazy" />
          <nav aria-label="Sidfot">
            <h2>Hitta på sidan</h2>
            {[...nav, ['#fragor', 'Vanliga frågor'], ['#kontakt', 'Kontakt']].map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div>
            <h2>Kontakt</h2>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <p>{company.address}<br />{company.hours}</p>
          </div>
        </div>
        <p className="wrap small">Fiktiv designmockup. Företaget, kontaktuppgifterna och projekten är påhittade.</p>
      </footer>
      <div className="mobile-bar">
        <a href={company.phoneHref}><Icon name="phone" size={20} /> Ring</a>
        <a href="#offert">Begär offert</a>
      </div>
    </>
  )
}
