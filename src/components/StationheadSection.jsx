import { STATIONHEAD_URL } from '../data/site.js'
import SoundWave from './SoundWave.jsx'

export default function StationheadSection() {
  return (
    <section id="stationhead" className="stationhead" aria-labelledby="stationhead-title">
      <div className="stationhead__inner">
        <div className="stationhead__text">
          <h2 id="stationhead-title" className="stationhead__title">
            Stream with us on Stationhead
          </h2>
          <p className="stationhead__body">Join here and let&rsquo;s stream together ONCE 🧡</p>
          <a className="button button--ink" href={STATIONHEAD_URL} target="_blank" rel="noreferrer">
            Join ONCE JIHYO
          </a>
        </div>

        <SoundWave className="stationhead__wave" />
      </div>
    </section>
  )
}
