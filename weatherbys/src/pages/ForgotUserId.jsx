import { useEffect } from 'react'
import AuthBar from '../components/AuthBar'

export default function ForgotUserId() {
  useEffect(() => {
    document.body.classList.add('no-nav')
    const s = document.getElementById('boot-splash')
    let fade
    const hold = setTimeout(() => {
      if (!s) return
      s.classList.add('done')
      fade = setTimeout(() => s.remove(), 500)
    }, 2500)
    return () => {
      clearTimeout(hold)
      clearTimeout(fade)
      document.body.classList.remove('no-nav')
    }
  }, [])

  return (
    <>
      <AuthBar />
      <main className="auth-page auth-center">
        <svg className="auth-icon" viewBox="0 0 64 64" aria-hidden="true">
          <path fill="#1a6fe8" d="M32 4 8 13v17c0 15 10.2 26.4 24 30 13.8-3.6 24-15 24-30V13L32 4z" />
          <circle cx="32" cy="25" r="7" fill="#fff" />
          <path fill="#fff" d="M32 35c-6.6 0-12 4-12 9v3.4c3.4 2.6 7.5 4.3 12 5 4.5-.7 8.6-2.4 12-5V44c0-5-5.4-9-12-9z" />
        </svg>
        <h1 className="auth-title">Forgotten your User ID?</h1>
        <p className="auth-copy">For security reasons, please contact your banker to retrieve your User ID.</p>
        <a className="auth-link" href="/contact-us">Visit Contact Page</a>
        <a className="auth-submit auth-ok" href="/login">OK</a>
      </main>
    </>
  )
}
