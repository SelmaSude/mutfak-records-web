import Hero from '../components/Hero.jsx'
import Artists from '../components/Artists.jsx'
import Archive from '../components/Archive.jsx'

export default function Home({ radioOpen, onToggleRadio }) {
  return (
    <>
      <Hero radioOpen={radioOpen} onToggleRadio={onToggleRadio} />
      <Artists />
      <Archive />
    </>
  )
}
