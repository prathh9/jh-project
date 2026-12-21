import Logo from './Logo.jsx'
import { STATIONHEAD_URL, UNION_YOUTUBE_URL } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Logo className="site-footer__mark" />
          <p>
            Jihyo Global Union is a fansite.
            <br />
            We are not affiliated with EMITHAUS.
          </p>
        </div>
        <ul className="site-footer__links">
          <li>
            <a href={STATIONHEAD_URL} target="_blank" rel="noreferrer">
              Stationhead
            </a>
          </li>
          <li>
            <a href={UNION_YOUTUBE_URL} target="_blank" rel="noreferrer">
              Our YouTube
            </a>
          </li>
        </ul>
        <p className="site-footer__copy">© {year} Jihyo Global Union</p>
      </div>
    </footer>
  )
}
