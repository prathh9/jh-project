import { FaInstagram, FaSpotify, FaApple, FaYoutube } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { SOCIALS } from '../data/socials.js'

const ICONS = {
  instagram: FaInstagram,
  spotify: FaSpotify,
  apple: FaApple,
  youtube: FaYoutube,
}

export default function FollowSection() {
  return (
    <section id="follow" className="follow" aria-labelledby="follow-title">
      <div className="follow__inner">
        <h2 id="follow-title" className="follow__title">
          Follow <span className="follow__name-accent">Jihyo</span>
        </h2>

        <ul className="follow__list">
          {SOCIALS.map((s) => {
            const Icon = ICONS[s.key]
            return (
              <li key={s.key}>
                <a
                  className="follow__link"
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                >
                  <Icon className="follow__icon" aria-hidden="true" />
                  <span className="follow__name">{s.name}</span>
                  <FiArrowUpRight className="follow__out" aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
