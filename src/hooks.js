import { useEffect, useState } from 'react'

// Adiciona .is-visible em todo elemento .reveal quando ele entra na tela
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Progresso de rolagem (0..1) + parallax suave nos numerais grandes
export function useScroll() {
  const [state, setState] = useState({ progress: 0, scrolled: false })

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      setState({ progress: max > 0 ? y / max : 0, scrolled: y > 40 })

      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.1
        const r = el.getBoundingClientRect()
        // desconta o deslocamento já aplicado para não "brigar" com ele mesmo
        const prev = parseFloat(el.dataset.py) || 0
        const offset = r.top + r.height / 2 - prev - window.innerHeight / 2
        const py = -offset * speed
        el.dataset.py = py
        el.style.setProperty('--py', `${py.toFixed(1)}px`)
        // posição relativa à tela (-1 em cima, 1 embaixo) para giros sutis
        el.style.setProperty('--pp', (offset / window.innerHeight).toFixed(3))
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return state
}

// Artes de linhas ([data-decor]) se afastam do mouse quando ele passa por cima,
// como os círculos do card principal. Fora delas, voltam devagar ao lugar.
export function useDecorMouse() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf = 0
    let x = -1e4
    let y = -1e4
    const update = () => {
      raf = 0
      document.querySelectorAll('[data-decor]').forEach((el) => {
        const r = el.getBoundingClientRect()
        const pad = 40
        const inside =
          x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad
        const hx = inside ? (x - (r.left + r.width / 2)) / r.width : 0
        const hy = inside ? (y - (r.top + r.height / 2)) / r.height : 0
        el.style.setProperty('--hx', hx.toFixed(3))
        el.style.setProperty('--hy', hy.toFixed(3))
      })
    }
    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onLeave = () => {
      x = y = -1e4
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])
}

// Posição na página ignorando transforms (os cards deslizam ao aparecer)
function docBox(el) {
  let x = 0
  let y = 0
  let n = el
  while (n) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

// Artes "ponte" ([data-bridge]): escala e posiciona a imagem para que a ponta de
// cima fique escondida atrás de um card e a de baixo atrás do card seguinte.
export function useBridges() {
  useEffect(() => {
    const layout = () => {
      document.querySelectorAll('[data-bridge]').forEach((img) => {
        if (!img.naturalWidth) return
        const cfg = JSON.parse(img.dataset.bridge)
        const a = document.querySelector(`#${cfg.from} .section__panel`)
        const b = document.querySelector(`#${cfg.to} .section__panel`)
        if (!a || !b || !img.offsetParent) return
        const A = docBox(a)
        const B = docBox(b)
        const S = docBox(img.offsetParent)

        // ponto onde cada ponta deve ficar (dentro dos cards)
        const p1 = { x: A.x + cfg.inA.x, y: A.y + A.h * cfg.inA.y }
        const p2y = B.y + B.h * cfg.inB.y

        const ratio = img.naturalWidth / img.naturalHeight
        const h = (p2y - p1.y) / (cfg.tipB[1] - cfg.tipA[1])
        const w = h * ratio
        const left = p1.x - cfg.tipA[0] * w
        const top = p1.y - cfg.tipA[1] * h

        img.style.width = `${w}px`
        img.style.left = `${left - S.x}px`
        img.style.top = `${top - S.y}px`
      })
    }

    const imgs = [...document.querySelectorAll('[data-bridge]')]
    imgs.forEach((i) => i.addEventListener('load', layout))
    const ro = new ResizeObserver(layout)
    ro.observe(document.body)
    document.fonts?.ready.then(layout)
    layout()
    return () => {
      imgs.forEach((i) => i.removeEventListener('load', layout))
      ro.disconnect()
    }
  }, [])
}

// Seção atualmente visível (para destacar o link no menu)
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}
