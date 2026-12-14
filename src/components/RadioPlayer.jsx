import { latestRelease } from '../data/releases.js'
import { CloseIcon } from './Icons.jsx'

// Mutfak Radyosu: açılınca son çıkan şarkının Spotify oynatıcısı ekranın altında beliriyor.
// Spotify kutusu sadece radyo açıldığında yükleniyor, açılmadan Spotify'a bağlanılmıyor.
export default function RadioPlayer({ open, onClose }) {
  if (!open) return null

  return (
    <aside className="radio-player" aria-label="Mutfak Radyosu">
      <div className="radio-head">
        <span>
          <strong>Mutfak Radyosu</strong> · {latestRelease.title}
        </span>
        <button type="button" onClick={onClose} aria-label="Radyoyu kapat">
          <CloseIcon />
        </button>
      </div>
      <iframe
        title={`${latestRelease.title} Spotify oynatıcı`}
        src={`https://open.spotify.com/embed/track/${latestRelease.spotifyId}?utm_source=generator&theme=0`}
        height="80"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </aside>
  )
}
