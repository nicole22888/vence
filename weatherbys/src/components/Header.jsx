import { useState } from 'react'
import { NAV, ALERT } from '../data'
import SearchOverlay from './SearchOverlay'

const Search = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13.333 0a13.333 13.333 0 0 1 10.26 21.85l6.7 6.696a1.333 1.333 0 0 1-1.886 1.886l-6.696-6.709A13.333 13.333 0 1 1 13.333 0zm0 2.667a10.667 10.667 0 1 0 0 21.333 10.667 10.667 0 0 0 0-21.333z" /></svg>
)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const [alert, setAlert] = useState(true)

  return (
    <>
      <header className={open ? 'nav-open' : ''}>
        <nav className="navbar" aria-label="Main navigation">
          <a href="/" className="navbar-brand">
            <img src="/crest.svg" alt="" />
            <span className="wordmark">Hampden Bank</span>
          </a>

          <ul className="nav-list">
            {NAV.map((n) => (
              <li key={n.label} className={`nav-item ${n.active ? 'active' : ''}`}>
                <a className={`nav-link ${n.active ? 'active' : ''}`} href={n.href}>{n.label}</a>
                {n.items && (
                  <div className="nav-sub">
                    {n.items.map((i) => <a key={i} href="#">{i}</a>)}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="nav-search" aria-label="Search" onClick={() => setSearch(true)}>
              <Search />
            </button>
            <a href="/contact-us" className="btn nav-contact">
              <span className="btn-title">Contact</span>
              <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M20.71 16.14c-.03.66-.29 1.3-.79 1.8l-5.63 5.63a1.345 1.345 0 1 1-1.9-1.9l5.67-5.67-5.67-5.67a1.345 1.345 0 0 1 1.9-1.9l5.63 5.63c.5.5.76 1.14.79 1.8z" /></svg>
            </a>
            <a href="https://onlinebanking.hampdendigital.com/" target="_blank" rel="noreferrer" className="btn btn-dark nav-login">
              <span className="btn-title">Login</span>
              <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M21.33 2.67a4 4 0 0 1 4 4v18.66a4 4 0 0 1-4 4H10.67a4 4 0 0 1-4-4v-4h2v4.67c0 .74.6 1.33 1.33 1.33h12c.74 0 1.33-.59 1.33-1.33v-20c0-.74-.59-1.33-1.33-1.33h-12c-.74 0-1.33.59-1.33 1.33v4.67h-2v-4a4 4 0 0 1 4-4h10.66z" /></svg>
            </a>
            <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span /><span />
            </button>
          </div>
        </nav>

        <div className="drawer">
          {NAV.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}
          <a href="/contact-us">Contact</a>
          <a href="https://onlinebanking.hampdendigital.com/" target="_blank" rel="noreferrer">Login</a>
        </div>
      </header>

      <div className="alert" hidden={!alert}>
        <p>{ALERT} <a href="/banking-safely">Read more</a></p>
        <button className="alert-dismiss" aria-label="Dismiss" onClick={() => setAlert(false)}>&#10005;</button>
      </div>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  )
}
