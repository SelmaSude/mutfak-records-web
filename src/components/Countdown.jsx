import { useEffect, useState } from 'react'

function timeLeft(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    done: diff === 0,
    gun: Math.floor(diff / 86400000),
    saat: Math.floor((diff / 3600000) % 24),
    dakika: Math.floor((diff / 60000) % 60),
    saniye: Math.floor((diff / 1000) % 60),
  }
}

// Şarkı henüz çıkmadıysa çıkış anına kalan süreyi saniye saniye gösteriyor
export default function Countdown({ target, onDone }) {
  const [left, setLeft] = useState(() => timeLeft(target))

  useEffect(() => {
    const id = setInterval(() => {
      const next = timeLeft(target)
      setLeft(next)
      if (next.done) {
        clearInterval(id)
        onDone?.()
      }
    }, 1000)
    return () => clearInterval(id)
  }, [target, onDone])

  return (
    <div className="countdown" role="timer" aria-live="off">
      {['gun', 'saat', 'dakika', 'saniye'].map((key) => (
        <div key={key} className="countdown-cell">
          <span className="countdown-num">{String(left[key]).padStart(2, '0')}</span>
          <span className="countdown-label">{key === 'gun' ? 'gün' : key}</span>
        </div>
      ))}
    </div>
  )
}
