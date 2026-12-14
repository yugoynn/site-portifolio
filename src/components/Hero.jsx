import { useEffect, useRef, useState } from 'react'
import { profile, nav } from '../data'

export default function Hero({ progress }) {
  const ref = useRef(null)
  const [word, setWord] = useState(0)

  // Troca a palavra grande a cada 3s
  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % profile.heroWords.length), 3000)
    return () => clearInterval(t)
  }, [])

  // Parallax leve dos círculos seguindo o mouse
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  const total = String(nav.length).padStart(2, '0')
  const current = String(Math.min(nav.length, Math.floor(progress * nav.length) + 1)).padStart(2, '0')

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__panel">
        <div className="hero__content">
          <p className="kicker hero__in" style={{ '--d': '.1s' }}>{profile.heroKicker}</p>

          <h1 className="hero__title hero__in" style={{ '--d': '.25s' }}>
            {profile.heroWords.map((w, i) => (
              <span key={w} className={`hero__word ${i === word ? 'is-on' : ''}`}>
                {w}
              </span>
            ))}
          </h1>

          <p className="hero__text hero__in" style={{ '--d': '.4s' }}>{profile.heroText}</p>

          <a href="#sobre" className="round-btn hero__in" style={{ '--d': '.55s' }}>
            <span className="round-btn__circle">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </span>
            <span>Ver mais</span>
          </a>
        </div>

        <div className="hero__art">
          <div className="circle circle--big" />
          <div className="circle circle--small" />
          <div className="circle circle--ring" />
          {profile.heroImage ? (
            <img className="hero__figure" src={profile.heroImage} alt={[profile.firstName, profile.lastName].filter(Boolean).join(' ')} />
          ) : (
            <div className="hero__monogram" aria-hidden="true">
              <span className="hero__first">{profile.firstName}</span>
              <span className="hero__last">{profile.lastName}</span>
            </div>
          )}
        </div>

        <div className="hero__pager">
          <span>{current}</span>
          <span className="hero__track">
            <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
          </span>
          <span>{total}</span>
        </div>

        <div className="hero__scroll">
          <span>Role</span>
          <i />
        </div>
      </div>
    </section>
  )
}
