import { artists } from '../data/artists.js'
import ArtistCard from './ArtistCard.jsx'
import Reveal from './Reveal.jsx'

export default function Artists() {
  return (
    <section id="mutfaktakiler" className="section">
      <div className="section-head">
        <h2 className="section-title">Mutfaktakiler</h2>
        <p className="section-sub">Kendi ağızlarından</p>
      </div>

      <div className="artist-grid">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>

      <Reveal className="kitchen-note">
        <p>
          Bu sayfayı onlara söylemeden hazırladık. Çünkü bu iki adam aylardır, kimse bakmazken,
          gecesini gündüzüne katıp çalıştı. 20 Kasım gecesi ilk şarkıları çıkıyor. Ne olursa olsun,
          biz Mutfağın Kurumsal kısmı olarak şimdiden çok gururluyuz. Mutfağa hoş geldiniz.
        </p>
        <p className="kitchen-sign">
          — |Kurumsal Mutfak Ekibi| —
          <br />— Mutfak Records —
        </p>
      </Reveal>
    </section>
  )
}
