import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/img/logo.png'
import { SoundIcon } from './Icons.jsx'

export default function Header({ radioOpen, onToggleRadio }) {
  // Sayfa aşağı kayınca başlığın arkasına koyu bir zemin geliyor
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Zaten ana sayfadaysak adres değişmeyebilir, o yüzden bölüme kendimiz kaydırıyoruz
  const goToSection = (id) => (event) => {
    if (location.pathname !== '/') return
    const el = document.getElementById(id)
    if (el) {
      event.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <Link to="/" className="brand" aria-label="Mutfak Records ana sayfa">
        <img src={logo} alt="" width="36" height="36" />
        <span className="brand-text">
          Mutfak
          <small>Records</small>
        </span>
      </Link>

      <nav className="main-nav" aria-label="Ana menü">
        <Link to="/#mutfaktakiler" onClick={goToSection('mutfaktakiler')}>Mutfaktakiler</Link>
        <Link to="/#arsiv" onClick={goToSection('arsiv')}>Arşiv</Link>
        <button
          type="button"
          className={`sound-btn${radioOpen ? ' is-on' : ''}`}
          onClick={onToggleRadio}
          aria-pressed={radioOpen}
          aria-label="Sesi aç/kapat"
          title={radioOpen ? 'Mutfak Radyosunu kapat' : 'Mutfak Radyosunu aç'}
        >
          <SoundIcon on={radioOpen} />
        </button>
      </nav>
    </header>
  )
}
