import { useEffect, useState } from 'react'
import { signIn } from '../lib/api'

const Eye = ({ off }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {off
      ? <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 3l18 18M10.6 6.2A9.9 9.9 0 0 1 12 6c5 0 9 4.5 9 6 0 .7-.9 2.2-2.6 3.5M6.4 8.2C4.3 9.4 3 10.8 3 12c0 1.5 4 6 9 6 1.3 0 2.5-.3 3.6-.8" />
      : <><path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 12c0-1.5 4-6 9-6s9 4.5 9 6-4 6-9 6-9-4.5-9-6z" /><circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" /></>}
  </svg>
)

export default function Login() {
  const [show, setShow] = useState(false)
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.body.classList.add('no-nav')
    const s = document.getElementById('boot-splash')
    let fade
    const hold = setTimeout(() => {
      if (!s) return
      s.classList.add('done')
      fade = setTimeout(() => s.remove(), 500)
    }, 2500)
    return () => { clearTimeout(hold); clearTimeout(fade); document.body.classList.remove('no-nav') }
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (busy) return
    setError('')
    setBusy(true)
    try {
      await signIn(userId.trim(), password)
      window.location.assign('/dashboard')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Welcome to online banking</h1>
        <p className="login-demo">Unofficial demonstration. Not affiliated with Hampden &amp; Co plc.</p>
        <p className="login-note">Be aware of fraudulent scams. We will never ask you to share log in credentials or passwords with us.</p>

        <form className="login-form" onSubmit={submit}>
          <label className="login-field">
            <span className="sr-only">User ID</span>
            <input value={userId} onChange={(e) => setUserId(e.target.value)} type="text" placeholder="User ID" autoComplete="username" required />
          </label>

          <label className="login-field">
            <span className="sr-only">Password</span>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type={show ? 'text' : 'password'} placeholder="Password" autoComplete="current-password" required />
            <button type="button" className="login-eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
              <Eye off={show} />
            </button>
          </label>

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="login-submit" disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</button>
        </form>

        <p className="login-forgot">
          Forgot <a href="/forgot-user-id">User ID</a> or <a href="/forgot-password">password</a> ?
        </p>

        <div className="login-trust">
          Hampden &amp; Co plc, trading as Hampden Bank. Registered in Scotland SC386922.<br />
          20/21 Charlotte Square, Edinburgh EH2 4DF.<br />
          Authorised by the Prudential Regulation Authority and regulated by the FCA and PRA.
        </div>

        <div className="login-badges">
          <img src="https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/images/FSCS_Protected-Badge-RGB_Landscape_PURPLE-Pos_2025-12-17-121320_tdyh.png?fit=cover&quality=82&width=640" alt="FSCS Protected" />
          <span className="take-five" aria-label="Take Five to stop fraud"><strong>TAKE</strong><strong>FIVE</strong><small>TO STOP FRAUD</small></span>
        </div>
      </div>
    </main>
  )
}
