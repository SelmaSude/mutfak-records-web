import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { PlayIcon } from './Icons.jsx'

export default function ReleaseCard({ release }) {
  return (
    <Reveal as="article" className="release-card">
      <Link to={`/arsiv/${release.slug}`} className="release-link">
        <div className="release-cover">
          <img src={release.cover} alt={`${release.title} kapak görseli`} loading="lazy" />
          <span className="release-play" aria-hidden="true">
            <PlayIcon />
          </span>
        </div>
        <h3 className="release-title">{release.title}</h3>
        <p className="release-meta">
          {release.artists} · {release.year}
        </p>
      </Link>
    </Reveal>
  )
}
