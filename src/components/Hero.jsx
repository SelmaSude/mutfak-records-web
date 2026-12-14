import { useState } from 'react'
import { latestRelease } from '../data/releases.js'
import Countdown from './Countdown.jsx'
import { PlayIcon, PauseIcon } from './Icons.jsx'

export default function Hero({ radioOpen, onToggleRadio }) {
  const release = latestRelease
  const isUpcoming = () => release.releaseAt && new Date(release.releaseAt) > new Date()
  const [upcoming, setUpcoming] = useState(isUpcoming)

  return (
    <section className="hero" aria-label="Geri sayım">
      <div className="hero-bg" style={{ backgroundImage: `url(${release.cover})` }} aria-hidden="true" />

      <div className="hero-content">
        <p className="eyebrow">
          {upcoming ? 'Yakında' : 'Son çıkan'} · {release.releaseDate}
        </p>
        <h1 className="hero-title">{release.title}</h1>
        <p className="hero-artists">{release.artists}</p>

        {upcoming ? (
          <Countdown target={release.releaseAt} onDone={() => setUpcoming(false)} />
        ) : (
          <a className="pill-btn" href={release.links.spotify} target="_blank" rel="noreferrer" lang="en">
            Spotify
          </a>
        )}
      </div>

      <button
        type="button"
        className={`radio-pill${radioOpen ? ' is-playing' : ''}`}
        onClick={onToggleRadio}
        aria-pressed={radioOpen}
      >
        <span className="radio-pill-icon">{radioOpen ? <PauseIcon /> : <PlayIcon />}</span>
        <strong>Mutfak Radyosu</strong>
        <span className="radio-pill-track">· {release.title}</span>
      </button>

      <a href="#mutfaktakiler" className="scroll-cue">
        Kaydır
      </a>
    </section>
  )
}
