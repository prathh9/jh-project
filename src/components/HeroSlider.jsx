import { SLIDES } from '../data/slides.js'

const SECONDS_PER_PHOTO = 7

const COPIES = 3

export default function HeroSlider() {
  const reel = Array.from({ length: COPIES }, (_, copy) =>
    SLIDES.map((slide) => ({ ...slide, copy })),
  ).flat()

  return (
    <section className="hero" aria-label="Photos of Jihyo">
      <h1 className="visually-hidden">Jihyo Global Union</h1>

      <div className="hero-reel">
        <ul
          className="hero-reel__track"
          style={{
            '--copies': COPIES,
            animationDuration: `${SLIDES.length * SECONDS_PER_PHOTO}s`,
          }}
        >
          {reel.map((slide) => {
            const isCopy = slide.copy > 0
            return (
              <li
                key={`${slide.copy}-${slide.src}`}
                className="hero-reel__item"
                aria-hidden={isCopy || undefined}
              >
                {slide.type === 'video' ? (
                  <video
                    src={slide.src}
                    poster={slide.poster}
                    muted
                    loop
                    autoPlay
                    playsInline
                    style={{ objectPosition: slide.focus }}
                    aria-label={isCopy ? undefined : slide.alt}
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={isCopy ? '' : slide.alt}
                    style={{ objectPosition: slide.focus }}
                    draggable="false"
                  />
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <p className="hero-lede">
        Global Fanbase dedicated to{' '}
        <a className="text-link" href="https://x.com/EMITHAUS" target="_blank" rel="noreferrer">
          EMITHAUS
        </a>{' '}
        Founder, TWICE Leader and Soloist JIHYO
      </p>
    </section>
  )
}
