import { useEffect } from 'react'
import AuthBar from '../components/AuthBar'

export default function ForgotPassword() {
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
      <main className="auth-page">
        <h1 className="auth-title auth-title-center">Forgotten your Password?</h1>
        <p className="auth-copy auth-copy-center">Please enter the following information to reset your password.</p>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          {[
            { name: 'userId', label: 'User ID', type: 'text' },
            { name: 'email', label: 'Email address', type: 'email' },
            { name: 'account', label: 'Account number', type: 'text' },
          ].map((f) => (
            <div className="auth-row" key={f.name}>
              <input className="auth-input" type={f.type} name={f.name} placeholder={f.label} aria-label={f.label} />
              <span className="auth-required">Required</span>
            </div>
          ))}

          <div className="auth-row">
            <span className="auth-dob">
              <input className="auth-input" type="text" name="dob" placeholder="Date of birth (dd/mm/yyyy)" aria-label="Date of birth" />
              <svg className="auth-cal" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="#1a6fe8" strokeWidth="1.8" />
                <path d="M3 10h18M8 3v4M16 3v4" stroke="#1a6fe8" strokeWidth="1.8" />
              </svg>
            </span>
            <span className="auth-required">Required</span>
          </div>

          <button type="submit" className="auth-submit">Submit</button>
        </form>
      </main>
    </>
  )
}
