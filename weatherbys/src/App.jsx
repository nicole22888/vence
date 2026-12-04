import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import { Notification, Intro, Tiles, Insights, BackToTop } from './components/Sections'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <Notification />
      <HeroCarousel />
      <main>
        <Intro />
        <Tiles />
        <Insights />
      </main>
      <BackToTop />
      <Footer />
    </>
  )
}
