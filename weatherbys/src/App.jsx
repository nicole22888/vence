import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import { Intro, Tabs, Closing } from './components/Sections'
import Footer from './components/Footer'
import Login from './pages/Login'

export default function App() {
  const { pathname, hostname, search } = window.location
  const path = pathname.replace(/\/$/, '')
  const loginHost = /^(onlinebank|login)\./.test(hostname)
  const loginQuery = new URLSearchParams(search).get('page') === 'login-form-main'

  if (path === '/login' || loginHost || loginQuery) return <Login />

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
