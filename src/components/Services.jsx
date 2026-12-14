import { useEffect, useState } from 'react'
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
const OUT_MS = 650

// Um tópico por vez, grande, com 3 linhas embaixo que mostram qual está ativo.
// A linha ativa vai enchendo e, quando completa, passa para o próximo (pausa com o mouse em cima).
// Na troca, o tópico antigo sai e o novo entra por cima dele, na direção da navegação.
export default function Services() {
  const [state, setState] = useState({ active: 0, prev: null, dir: 1 })
  const { active, prev, dir } = state

  const go = (i, d) =>
    setState((st) => (i === st.active ? st : { active: i, prev: st.active, dir: d ?? (i > st.active ? 1 : -1) }))
  const next = () => go((active + 1) % services.length, 1)

  // tira o tópico que saiu depois que a animação de saída termina
  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setState((st) => ({ ...st, prev: null })), OUT_MS)
    return () => clearTimeout(t)
  }, [prev, active])

  const layers = prev === null ? [active] : [prev, active]
  const phase = (i) => (i === active ? 'is-in' : 'is-out')

  const wide = (
    <div className="feature reveal" style={{ '--d': '.35s', '--dir': dir }}>
      <div className="feature__stage">
        <div className="card__cover feature__cover">
          {layers.map((i) => (
            <div key={i} className={`feature__slide ${phase(i)}`} aria-hidden={i !== active}>
              <span className="card__index">{pad(i)}</span>
              <span className="feature__orb">
                <span className="card__circle">
                  {icons[services[i].icon] && (
                    <svg className="card__icon" viewBox="0 0 48 48" aria-hidden="true">
                      {icons[services[i].icon]}
                    </svg>
                  )}
                </span>
              </span>
            </div>
          ))}
          <span key={`sheen-${active}`} className="feature__sheen" aria-hidden="true" />
        </div>
        <div className="feature__info" aria-live="polite">
          {layers.map((i) => (
            <div key={i} className={`feature__copy ${phase(i)}`} aria-hidden={i !== active}>
              <span className="feature__mask">
                <p className="kicker kicker--accent">{services[i].tag}</p>
              </span>
              <span className="feature__mask">
                <h3 className="feature__title">{services[i].title}</h3>
              </span>
              <p className="feature__text">{services[i].text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="feature__lines" role="tablist" aria-label="Áreas">
        {services.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === active}
            className={`feature__line ${i === active ? 'is-active' : ''}`}
            onClick={() => go(i)}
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
