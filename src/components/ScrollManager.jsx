import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Sayfa değişince en üste kaydırır, adreste #mutfaktakiler gibi bir bölüm varsa oraya gider.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Bölüm ekrana çizilsin diye bir kare bekliyoruz
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
