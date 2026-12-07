import { useEffect, useState } from 'react'
import { FSCS_BADGE } from '../data'

const Eye = ({ off }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {off ? (
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 3l18 18M10.6 6.2A9.9 9.9 0 0 1 12 6c5 0 9 4.5 9 6 0 .7-.9 2.2-2.6 3.5M6.4 8.2C4.3 9.4 3 10.8 3 12c0 1.5 4 6 9 6 1.3 0 2.5-.3 3.6-.8" />
    ) : (
      <>
        <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 12c0-1.5 4-6 9-6s9 4.5 9 6-4 6-9 6-9-4.5-9-6z" />
        <circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </>
    )}
  </svg>
)

export default function Login() {
  const [show, setShow] = useState(false)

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
    <main className="login-page">
      <div className="login-card">
        <h1>Welcome to online banking</h1>
        <p className="login-note">Be aware of fraudulent scams. We will never ask you to share log in credentials or passwords with us.</p>

        <form className="login-form" onSubmit={(e) => { e.preventDefault(); window.location.assign('/dashboard') }}>
          <label className="login-field">
            <span className="sr-only">User ID</span>
            <input type="text" placeholder="User ID" defaultValue="123" autoComplete="username" />
          </label>

          <label className="login-field">
            <span className="sr-only">Password</span>
            <input type={show ? 'text' : 'password'} placeholder="Password" defaultValue="123" autoComplete="current-password" />
            <button type="button" className="login-eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
              <Eye off={show} />
            </button>
          </label>

          <button type="submit" className="login-submit">Log in</button>
        </form>

        <p className="login-forgot">
          Forgot <a href="/forgot-user-id">User ID</a> or <a href="/forgot-password">password</a> ?
        </p>

        <div className="login-badges">
          <img src={FSCS_BADGE} alt="FSCS Protected" />
          <span className="take-five" aria-label="Take Five to stop fraud">
            <strong>TAKE</strong><strong>FIVE</strong><small>TO STOP FRAUD</small>
          </span>
        </div>
      </div>
    </main>
  )
}
