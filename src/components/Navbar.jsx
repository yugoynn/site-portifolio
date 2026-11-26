import { useState } from 'react'
import { nav, profile } from '../data'
import Logo from './Logo'

export default function Navbar({ scrolled, active }) {
  const [open, setOpen] = useState(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
        <Logo />
        <span>{profile.initials}</span>
      </a>

      <nav className="nav__links">
        {nav.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={active === n.id ? 'is-active' : ''}
            onClick={() => setOpen(false)}
          >
            {n.label}
          </a>
        ))}
      </nav>

      <button className="nav__toggle" aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
      </button>
    </header>
  )
}
