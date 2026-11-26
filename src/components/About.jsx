import { useState } from 'react'
import { about, figures } from '../data'
import Section from './Section'

export default function About() {
  const [tab, setTab] = useState(0)

  const aside = (
    <ul className="subnav">
      {about.tabs.map((t, i) => (
        <li key={t}>
          <button className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
            {t}
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <Section id="sobre" number="01" kicker={about.tabs[tab]} title={about.title} aside={aside} figure={figures.sobre}>
      <div key={tab} className="fade-swap">
        {about.paragraphs.map((p, i) => (
          <p key={i} className="body-text" style={{ '--d': `${0.1 + i * 0.1}s` }}>
            {p}
          </p>
        ))}
      </div>
    </Section>
  )
}
