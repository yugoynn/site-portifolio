import { Children, cloneElement, useState } from 'react'
import { services } from '../data'
import Section from './Section'

const icons = {
  browser: (
    <>
      <rect x="7" y="9" width="34" height="30" rx="4" />
      <path d="M7 18h34" />
      <circle className="card__icon-dot" cx="12.5" cy="13.5" r="1.4" />
      <circle className="card__icon-dot" cx="17" cy="13.5" r="1.4" />
      <circle className="card__icon-dot" cx="21.5" cy="13.5" r="1.4" />
    </>
  ),
  toggles: (
    <>
      <rect x="7" y="8" width="34" height="14" rx="7" />
      <circle cx="14" cy="15" r="3.6" />
      <rect x="7" y="26" width="34" height="14" rx="7" />
      <circle cx="34" cy="33" r="3.6" />
    </>
  ),
  image: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="2" />
      <path d="M8 33h32" />
      <path d="M8 29l9-11 7 8 4-4 12 9" />
      <path d="M8 14a6 6 0 0 0 6-6" />
    </>
  ),
}

const pad = (n) => String(n + 1).padStart(2, '0')

// cada traço do ícone recebe pathLength=1 e um índice, para ser desenhado em sequência
const drawn = (icon) =>
  Children.toArray(icon.props.children).map((el, i) =>
    cloneElement(el, { pathLength: 1, style: { '--i': i } })
  )

// Um tópico por vez, grande, com 3 linhas embaixo que mostram qual está ativo.
// A linha ativa vai enchendo e, quando completa, passa para o próximo (pausa com o mouse em cima).
// Na troca, a bola nasce pequena e cresce enquanto o ícone é desenhado traço por traço.
export default function Services() {
  const [active, setActive] = useState(0)
  const s = services[active]
  const next = () => setActive((a) => (a + 1) % services.length)

  const wide = (
    <div className="feature reveal" style={{ '--d': '.35s' }}>
      <div className="feature__stage">
        <div className="card__cover feature__cover">
          <span className="card__index">{pad(active)}</span>
          <span key={active} className="feature__orb">
            <span className="card__circle">
              {icons[s.icon] && (
                <svg className="card__icon" viewBox="0 0 48 48" aria-hidden="true">
                  {drawn(icons[s.icon])}
                </svg>
              )}
            </span>
          </span>
        </div>
        <div key={active} className="feature__info fade-swap" aria-live="polite">
          <p className="kicker kicker--accent" style={{ '--d': '.1s' }}>{s.tag}</p>
          <h3 className="feature__title" style={{ '--d': '.18s' }}>{s.title}</h3>
          <p className="feature__text" style={{ '--d': '.26s' }}>{s.text}</p>
        </div>
      </div>

      <div className="feature__lines" role="tablist" aria-label="Áreas">
        {services.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === active}
            className={`feature__line ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="feature__bar">
              <span
                key={i === active ? `on-${active}` : 'off'}
                className="feature__fill"
                onAnimationEnd={i === active ? next : undefined}
              />
            </span>
            <span className="feature__label">
              <b>{pad(i)}</b> {it.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  )

  return <Section id="faco" number="02" kicker="Meu trabalho" title="O que eu faço" side="right" wide={wide} />
}
