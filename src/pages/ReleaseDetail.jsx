import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findRelease, platforms, sortedReleases } from '../data/releases.js'
import NotFound from './NotFound.jsx'

// Tek şarkı sayfası: /arsiv/gozlerime-bak gibi adreslerle açılıyor
export default function ReleaseDetail() {
  const { slug } = useParams()
  const release = findRelease(slug)

  useEffect(() => {
    document.title = release ? `${release.title} · Mutfak Records` : 'Mutfak Records'
    return () => {
      document.title = 'Mutfak Records'
    }
  }, [release])

  if (!release) return <NotFound />

  const others = sortedReleases.filter((r) => r.slug !== release.slug)

  return (
    <div className="page release-page">
      <Link to="/#arsiv" className="back-link">← Arşive dön</Link>

      <div className="release-detail">
        <img src={release.cover} alt={`${release.title} kapak görseli`} className="release-detail-cover" />
        <div className="release-detail-body">
          <p className="eyebrow">{release.releaseDate ?? release.year}</p>
          <h1 className="release-detail-title">{release.title}</h1>
          <p className="hero-artists">{release.artists}</p>

          <div className="platform-links">
            {Object.entries(release.links).map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noreferrer" className="pill-btn" lang="en">
                {platforms[key]}
              </a>
            ))}
          </div>

          <iframe
            className="spotify-embed"
            title={`${release.title} Spotify oynatıcı`}
            src={`https://open.spotify.com/embed/track/${release.spotifyId}?utm_source=generator&theme=0`}
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>

      {others.length > 0 && (
        <div className="more-releases">
          <h2 className="section-sub">Arşivden</h2>
          <ul>
            {others.map((r) => (
              <li key={r.slug}>
                <Link to={`/arsiv/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
