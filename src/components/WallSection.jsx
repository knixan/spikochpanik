import { useState } from 'react'
import { layers, standards } from '../data.js'

// Synlig del av varje lager: [x, bredd]
const frames = [[10, 120], [130, 60], [190, 70], [260, 200], [460, 100], [560, 150]]
const range = (n) => Array.from({ length: n }, (_, i) => i)

// En vägg skalad lager för lager, utsidan till vänster och insidan till höger.
function WallDrawing({ active, onSelect }) {
  const layer = (i) => ({ className: 'layer', onClick: () => onSelect(i) })
  const [frameX, frameWidth] = frames[active]
  return (
    <svg className="wall-svg" viewBox="0 0 720 460" role="img"
      aria-label="Genomskärning av en träregelvägg i sex lager, från ytterpanel till gipsskiva">
      <defs>
        <pattern id="ull" width="28" height="20" patternUnits="userSpaceOnUse">
          <rect width="28" height="20" fill="#f6dc8a" />
          <path d="M0 10q7-12 14 0t14 0" fill="none" stroke="#d9b24a" strokeWidth="2" />
        </pattern>
      </defs>

      <g {...layer(5)}>
        <rect x="560" y="20" width="150" height="400" fill="#f4f6f8" />
        <path d="M640 20v400" stroke="#cfd6de" strokeWidth="2" />
        {range(7).map((i) => <g key={i} fill="#9aa6b3"><circle cx="630" cy={48 + i * 58} r="3" /><circle cx="650" cy={48 + i * 58} r="3" /></g>)}
        <rect x="664" y="290" width="30" height="30" rx="4" fill="#fff" stroke="#9aa6b3" strokeWidth="2" />
        <circle cx="679" cy="305" r="8" fill="none" stroke="#9aa6b3" strokeWidth="2" />
      </g>

      <g {...layer(4)}>
        <rect x="450" y="20" width="120" height="400" fill="#a9d3f2" />
        <path d="M470 20 450 90M520 20 450 260M570 30 450 420M570 200 500 420" stroke="#d6ecfb" strokeWidth="5" />
        <rect x="450" y="206" width="120" height="16" fill="#5b9fd0" />
      </g>

      <g {...layer(3)}>
        <rect x="260" y="20" width="200" height="400" fill="url(#ull)" />
        {[266, 420].map((x) => (
          <g key={x}>
            <rect x={x} y="20" width="30" height="400" fill="#e2ac64" />
            <path d={`M${x + 9} 20v400M${x + 20} 20q-6 200 0 400`} stroke="#c58a41" strokeWidth="1.5" fill="none" />
          </g>
        ))}
        <path d="M281 60h154M281 52v16M435 52v16" stroke="#07172e" strokeWidth="2.5" />
        <rect x="306" y="44" width="104" height="32" fill="#fff" />
        <text x="358" y="66" textAnchor="middle">c/c 600</text>
      </g>

      <g {...layer(2)}>
        <rect x="190" y="20" width="80" height="400" fill="#5f7285" />
        <path d="M190 220h80" stroke="#43566a" strokeWidth="3" />
      </g>

      <g {...layer(1)}>
        <rect x="120" y="20" width="80" height="400" fill="#495b6d" />
        {[50, 170, 290, 385].map((y) => (
          <g key={y}><rect x="120" y={y} width="110" height="22" fill="#e9bd7d" /><rect x="120" y={y + 17} width="110" height="5" fill="#b98240" /></g>
        ))}
      </g>

      <g {...layer(0)}>
        <rect x="10" y="20" width="120" height="400" fill="#8d2a1e" />
        {[10, 58, 106].map((x) => (
          <g key={x}>
            <rect x={x} y="20" width="28" height="400" fill="#b23a2a" />
            <rect x={x + 24} y="20" width="4" height="400" fill="#7a2217" />
            {[61, 181, 301, 396].map((y) => <circle key={y} cx={x + 12} cy={y} r="2.6" fill="#5e1a11" />)}
          </g>
        ))}
      </g>

      <rect x={frameX} y="20" width={frameWidth} height="400" fill="none" stroke="#07172e" strokeWidth="6" />

      {[70, 160, 225, 360, 510, 596].map((x, i) => (
        <g key={x} className="pin" onClick={() => onSelect(i)}>
          <circle cx={x} cy="250" r="19" fill={active === i ? '#ffc51f' : '#fff'} stroke="#07172e" strokeWidth="3" />
          <text x={x} y="257" textAnchor="middle">{i + 1}</text>
        </g>
      ))}
      <text x="10" y="450">Utsida</text>
      <text x="710" y="450" textAnchor="end">Insida</text>
    </svg>
  )
}

export default function WallSection() {
  const [active, setActive] = useState(3)
  return (
    <section className="band" id="byggstandard">
      <div className="wrap">
        <div className="head">
          <h2>Det viktigaste syns inte när vi är klara</h2>
          <p>Så här bygger vi en yttervägg. Tryck på ett lager för att se vad det gör och varför vi inte slarvar med det.</p>
        </div>
        <div className="wall">
          <WallDrawing active={active} onSelect={setActive} />
          <ol className="layers">
            {layers.map(([name, text], i) => (
              <li key={name} className={active === i ? 'on' : ''}>
                <button type="button" aria-expanded={active === i} onClick={() => setActive(i)}><b>{i + 1}</b> {name}</button>
                {active === i && <p>{text}</p>}
              </li>
            ))}
          </ol>
        </div>
        <p className="small">Förenklad principskiss. Mått och material väljs efter huset.</p>
        <h3 className="standards-title">Regler och avtal vi arbetar efter</h3>
        <dl className="standards">
          {standards.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}
