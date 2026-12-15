import { useState } from 'react'
import { NAV, ALERT } from '../data'
import SearchOverlay from './SearchOverlay'

const Search = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13.333 0a13.333 13.333 0 0 1 10.26 21.85l6.7 6.696a1.333 1.333 0 0 1-1.886 1.886l-6.696-6.709A13.333 13.333 0 1 1 13.333 0zm0 2.667a10.667 10.667 0 1 0 0 21.333 10.667 10.667 0 0 0 0-21.333z" /></svg>
)

const Chat = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M27 5H9a2.5 2.5 0 0 0-2.5 2.5v11A2.5 2.5 0 0 0 9 21h1.5v4.5L15 21h12a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 27 5z" /><circle cx="13" cy="12.5" r="1.3" fill="currentColor" /><circle cx="18" cy="12.5" r="1.3" fill="currentColor" /><circle cx="23" cy="12.5" r="1.3" fill="currentColor" /></svg>
)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const [alert, setAlert] = useState(true)
  const [expanded, setExpanded] = useState(null)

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
            <a href="/contact-us" className="btn nav-chat" aria-label="Chat">
              <Chat />
            </a>
            <a href="https://onlinebank.hampdenbnk.com" className="btn btn-dark nav-login">
              <span className="btn-title">Login</span>
              <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M21.33 2.67a4 4 0 0 1 4 4v18.66a4 4 0 0 1-4 4H10.67a4 4 0 0 1-4-4v-4h2v4.67c0 .74.6 1.33 1.33 1.33h12c.74 0 1.33-.59 1.33-1.33v-20c0-.74-.59-1.33-1.33-1.33h-12c-.74 0-1.33.59-1.33 1.33v4.67h-2v-4a4 4 0 0 1 4-4h10.66z" /></svg>
            </a>
            <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span /><span />
            </button>
          </div>
        </nav>

        <div className="drawer">
          {NAV.map((n) => (
            <div key={n.label}>
              {n.items ? (
                <>
                  <button
                    className="drawer-row"
                    aria-expanded={expanded === n.label}
                    onClick={() => setExpanded(expanded === n.label ? null : n.label)}
                  >
                    {n.label}
                    <span className="plus" aria-hidden="true">+</span>
                  </button>
                  <div className={`drawer-sub ${expanded === n.label ? 'open' : ''}`}>
                    {n.items.map((i) => <a key={i} href="#">{i}</a>)}
                  </div>
                </>
              ) : (
                <a className="drawer-row" href={n.href}>{n.label}</a>
              )}
            </div>
          ))}
          <button className="drawer-search" onClick={() => { setOpen(false); setSearch(true) }}>
            <Search />
            Search
          </button>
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
