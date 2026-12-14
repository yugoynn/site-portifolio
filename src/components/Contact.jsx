import { contact, profile, figures } from '../data'
import Section from './Section'
import Logo from './Logo'

export default function Contact() {
  return (
    // .page-end corta as linhas que descem até o rodapé, para não aumentar a página
    <div className="page-end">
      <Section id="contato" number="04" kicker="Vamos conversar" title={contact.title} side="right" figure={figures.contato}>
        <p className="body-text reveal" style={{ '--d': '.35s' }}>{contact.text}</p>
        <a href={`mailto:${contact.email}`} className="email reveal" style={{ '--d': '.45s' }}>
          {contact.email}
        </a>
        <div className="socials reveal" style={{ '--d': '.55s' }}>
          {contact.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </Section>

      <footer className="footer">
        <Logo size={22} />
        <span>
          © {new Date().getFullYear()} {[profile.firstName, profile.lastName].filter(Boolean).join(' ')}
        </span>
        <a href="#top">Voltar ao topo ↑</a>
      </footer>
    </div>
  )
}
