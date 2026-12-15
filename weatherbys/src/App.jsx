import { useEffect, useState } from 'react'
import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import { Intro, Tabs, Closing } from './components/Sections'
import Footer from './components/Footer'
import Login from './pages/Login'
import ForgotUserId from './pages/ForgotUserId'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import Info from './pages/Info'
import DemoBar from './components/DemoBar'
import { INFO_PATHS } from './content/pages'
import { session } from './lib/api'

const AUTH_PATHS = ['/login', '/forgot-user-id', '/forgot-password']

export default function App() {
  const { pathname, hostname, search } = window.location
  const path = pathname.replace(/\/$/, '')
  const isApp = path.startsWith('/dashboard')
  const [ready, setReady] = useState(!isApp)

  useEffect(() => {
    if (!isApp) return
    session().then((s) => {
      if (!s) window.location.assign('/login')
      else setReady(true)
    })
  }, [isApp])

  if (isApp) return ready ? <Dashboard /> : null

  const authHost = /^(onlinebank|login)\./.test(hostname)
  const loginQuery = new URLSearchParams(search).get('page') === 'login-form-main'

  if (INFO_PATHS.includes(path.slice(1))) return <><DemoBar /><Info slug={path.slice(1)} /></>
  if (path === '/forgot-user-id') return <><DemoBar /><ForgotUserId /></>
  if (path === '/forgot-password') return <><DemoBar /><ForgotPassword /></>
  if (AUTH_PATHS.includes(path) || authHost || loginQuery) return <><DemoBar /><Login /></>

  return (
    <>
      <DemoBar />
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
