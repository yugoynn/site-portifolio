import { services } from '../data'
import Section from './Section'

export default function Services() {
  return (
    <Section id="faco" number="02" kicker="Meu trabalho" title="O que eu faço" side="right">
      <div className="cards">
        {services.map((s, i) => (
          <article key={i} className="card reveal" style={{ '--d': `${0.3 + i * 0.12}s` }}>
            <div className="card__cover">
              <span className="card__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="card__circle" />
            </div>
            <p className="kicker kicker--accent">{s.tag}</p>
            <h3 className="card__title">{s.title}</h3>
            <p className="card__text">{s.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
