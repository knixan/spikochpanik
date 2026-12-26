import spik from '../assets/spik.webp'
import panik from '../assets/panik.webp'
import facadeWork from '../assets/hyvel.webp'

export default function About() {
  return (
    <section className="band about" id="om-oss">
      <div className="wrap">
        <div className="head">
          <h2>En slår i. En dubbelkollar.</h2>
          <p>Ett bra bygge behöver båda. Därför skickar vi aldrig den ena utan den andra.</p>
        </div>
        <div className="people">
          <article className="person person-spik">
            <img src={spik} alt="Spik blinkar och håller en hammare" loading="lazy" />
            <div>
              <h3>Spik</h3>
              <p>Ser lösningen innan kaffet har kallnat. Ansvarar för stomme, tak och gott humör på bygget.</p>
              <p><strong>Säger ofta:</strong> ”Det löser vi.”</p>
            </div>
          </article>
          <article className="person person-panik">
            <img src={panik} alt="Panik ser förskräckt ut och kramar en planka" loading="lazy" />
            <div>
              <h3>Panik</h3>
              <p>Mäter tre gånger och sågar en. Ansvarar för egenkontroll, fuktmätning och papper till kommunen.</p>
              <p><strong>Säger ofta:</strong> ”Har någon kollat att den är i våg?”</p>
            </div>
          </article>
          <figure className="craft">
            <img src={facadeWork} alt="Byggsnickare kontrollerar att den röda träpanelen sitter i lod med ett vattenpass" loading="lazy" />
            <figcaption>Skämten är tecknade. Hantverket är på riktigt.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
