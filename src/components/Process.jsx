import ritning from '../assets/ritning.webp'
import { steps } from '../data.js'

export default function Process() {
  return (
    <section className="band" id="sa-gar-det-till">
      <div className="wrap process">
        <img src={ritning} loading="lazy" alt="Planritningar, måttband, skruvdragare och skruvar på ett träbord" />
        <div>
          <h2>Så går det till</h2>
          <ol className="steps">
            {steps.map(([title, text, note]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="note">{note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
