import { projects, figures } from '../data'
import Section from './Section'

export default function Projects() {
  return (
    <Section id="projetos" number="03" kicker="Selecionados" title="Projetos" figure={figures.projetos}>
      <ul className="project-list">
        {projects.map((p, i) => (
          <li key={i} className="project reveal" style={{ '--d': `${0.3 + i * 0.08}s` }}>
            <a
              href={p.href || '#'}
              {...(p.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="project__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="project__title">{p.title}</span>
              <span className="project__tag">{p.tag}</span>
              <span className="project__year">{p.year}</span>
              <span className="project__arrow">→</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
