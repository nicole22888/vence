export default function AuthBar() {
  return (
    <div className="auth-head">
      <a className="auth-back" href="/login" aria-label="Back">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M11.1 16.1c.03.66.29 1.3.79 1.8l5.63 5.63a1.345 1.345 0 1 0 1.9-1.9L13.75 16l5.67-5.67a1.345 1.345 0 0 0-1.9-1.9l-5.63 5.63c-.5.5-.76 1.14-.79 1.8z" /></svg>
      </a>
      <img className="auth-crest" src="/crest.svg" alt="Hampden Bank" />
    </div>
  )
}
