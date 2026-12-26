import { company, faqs } from '../data.js'
import Icon from './Icon.jsx'

export default function Faq() {
  return (
    <section className="band pale" id="fragor">
      <div className="wrap faq">
        <div>
          <h2>Vanliga frågor</h2>
          <p>Hittar du inte svaret? Ring, vi pratar hellre en gång för mycket än river en gång för mycket.</p>
          <a className="btn btn-line" href={company.phoneHref}><Icon name="phone" size={20} /> {company.phone}</a>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
