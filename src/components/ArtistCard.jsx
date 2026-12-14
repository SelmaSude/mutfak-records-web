import Reveal from './Reveal.jsx'

export default function ArtistCard({ artist }) {
  return (
    <Reveal as="article" className="artist-card">
      <div className="artist-photo">
        <img src={artist.photo} alt={artist.name} loading="lazy" />
      </div>
      <div className="artist-body">
        <h3 className="artist-name">{artist.name}</h3>
        <p className="artist-role">{artist.role}</p>
        <blockquote className="artist-quote">{artist.quote}</blockquote>
        <ul className="artist-links">
          {artist.links.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noreferrer" lang="en">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
