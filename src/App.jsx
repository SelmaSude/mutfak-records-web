import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import RadioPlayer from './components/RadioPlayer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import ReleaseDetail from './pages/ReleaseDetail.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  // Mutfak Radyosu açık mı kapalı mı? Hem üstteki ses butonu hem de
  // ana sayfadaki radyo butonu aynı durumu kullanıyor.
  const [radioOpen, setRadioOpen] = useState(false)
  const toggleRadio = () => setRadioOpen((open) => !open)

  return (
    <>
      <ScrollManager />
      <Header radioOpen={radioOpen} onToggleRadio={toggleRadio} />
      <main>
        <Routes>
          <Route path="/" element={<Home radioOpen={radioOpen} onToggleRadio={toggleRadio} />} />
          <Route path="/arsiv/:slug" element={<ReleaseDetail />} />
          <Route path="/yasal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <RadioPlayer open={radioOpen} onClose={() => setRadioOpen(false)} />
    </>
  )
}
