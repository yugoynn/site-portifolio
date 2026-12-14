import { decor as allDecor } from '../data'

// Moldura comum das seções: numeral grande com textura + rótulo + título
// `figure` (opcional): { src, alt } — imagem de estátua numa coluna própria
// `figure.variant: 'stain'` — vira uma mancha de fundo cobrindo a lateral esquerda do card
// `wide` (opcional): conteúdo que ocupa a largura inteira do painel, abaixo do título
// Artes de linhas ao lado do card vêm de `decor` em data.js (pela id da seção)
export default function Section({ id, number, kicker, title, side = 'left', children, aside, figure, wide }) {
  const stain = figure?.variant === 'stain'
  const column = figure && !stain
  const decor = allDecor[id] || []
  // o espaço vazio fica do lado oposto ao card
  const freeSide = side === 'left' ? 'right' : 'left'

  return (
    <section
      id={id}
      className={`section section--${side} ${decor.length ? 'has-swirl' : ''}`}
      style={{ '--card-w': column ? '1240px' : '1100px' }}
    >
      {decor.map((d, i) => (
        <img
          key={i}
          className={[
            'section__swirl',
            `section__swirl--${d.place || freeSide}`,
            d.align === 'edge' ? 'section__swirl--edge' : '',
            d.fade ? `section__swirl--fade-${d.fade}` : '',
            d.bridge ? 'section__swirl--bridge' : '',
          ].join(' ')}
          data-bridge={d.bridge ? JSON.stringify(d.bridge) : undefined}
          style={{
            '--size': d.size ?? 1,
            '--rot': `${d.rotate ?? 0}deg`,
            '--shift': d.shift ?? 0,
          }}
          src={d.src}
          alt=""
          aria-hidden="true"
          data-parallax={d.bridge ? undefined : d.speed ?? 0.18}
          data-decor=""
        />
      ))}
      <div className={`section__panel reveal ${column ? 'has-figure' : ''} ${stain ? 'has-stain' : ''}`}>
        {stain && (
          <div
            className="section__stain"
            aria-hidden="true"
            style={{ backgroundImage: `url(${figure.src})` }}
          />
        )}
        <div className="section__head">
          <div className="numeral" data-parallax="0.08" aria-hidden="true">
            {number}
          </div>
          {aside}
        </div>
        <div className="section__body">
          <p className="kicker kicker--accent reveal" style={{ '--d': '.1s' }}>{kicker}</p>
          <h2 className="section__title reveal" style={{ '--d': '.2s' }}>{title}</h2>
          <span className="rule reveal" style={{ '--d': '.3s' }} />
          {children}
        </div>
        {wide && <div className="section__wide">{wide}</div>}
        {column && (
          <figure className="section__figure reveal" style={{ '--d': '.45s' }}>
            <span className="section__glow" aria-hidden="true" />
            <img src={figure.src} alt={figure.alt} loading="lazy" data-parallax="0.04" />
          </figure>
        )}
      </div>
    </section>
  )
}
