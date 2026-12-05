import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import { Intro, Tabs, Closing } from './components/Sections'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroCarousel />
        <Intro />
        <Tabs />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
