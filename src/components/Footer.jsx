import { Link } from 'react-router-dom'
import logo from '../assets/img/logo.png'
import { site } from '../data/site.js'
import { latestRelease } from '../data/releases.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <img src={logo} alt="Mutfak Records" className="footer-logo" width="72" height="72" />
      <ul className="footer-social">
        <li>
          <a href={site.youtube} target="_blank" rel="noreferrer" lang="en">YouTube</a>
        </li>
        <li>
          <a href={latestRelease.links.spotify} target="_blank" rel="noreferrer" lang="en">Spotify</a>
        </li>
      </ul>
      <p className="footer-copy">
        © {site.year} {site.name}. Tüm hakları saklıdır.
      </p>
      <p className="footer-note">
        Bu sürüm Web Geliştirme; Yapay Zeka eğitimi için React ile yeniden yazıldı. Asıl site:{' '}
        <a href={`https://${site.domain}`} target="_blank" rel="noreferrer">{site.domain}</a>
      </p>
      <ul className="footer-legal">
        <li><Link to="/yasal#kvkk">KVKK Aydınlatma Metni</Link></li>
        <li><Link to="/yasal#cerez">Çerez Politikası</Link></li>
        <li><Link to="/yasal#kunye">Künye</Link></li>
      </ul>
    </footer>
  )
}
