import { useMemo, useState } from 'react'
import { sortedReleases, platforms } from '../data/releases.js'
import ReleaseCard from './ReleaseCard.jsx'

// Arşiv: şarkılar data dosyasından geliyor, platforma göre süzülebiliyor
export default function Archive() {
  const [platform, setPlatform] = useState('hepsi')

  const list = useMemo(
    () =>
      platform === 'hepsi'
        ? sortedReleases
        : sortedReleases.filter((release) => release.links[platform]),
    [platform],
  )

  const filters = [['hepsi', 'Hepsi'], ...Object.entries(platforms)]

  return (
    <section id="arsiv" className="section">
      <div className="section-head">
        <h2 className="section-title">Arşiv</h2>
        <p className="section-sub">{list.length} şarkı</p>
      </div>

      <div className="filter-bar" role="group" aria-label="Platforma göre süz">
        {filters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`chip${platform === key ? ' is-active' : ''}`}
            aria-pressed={platform === key}
            onClick={() => setPlatform(key)}
            lang={key === 'hepsi' ? undefined : 'en'}
          >
            {label}
          </button>
        ))}
      </div>

      {list.length > 0 ? (
        <div className="release-grid">
          {list.map((release) => (
            <ReleaseCard key={release.slug} release={release} />
          ))}
        </div>
      ) : (
        <p className="empty">Bu platformda henüz şarkı yok.</p>
      )}
    </section>
  )
}
