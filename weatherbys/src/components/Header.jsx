import { useEffect, useRef, useState } from 'react'
import { NAV, PHONES, LOGO } from '../data'
import SearchOverlay from './SearchOverlay'

const Chevron = () => (
  <svg className="chev" viewBox="0 0 512 512">
    <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
  </svg>
)

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
)

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null)
  const [navOpen, setNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [phonesOpen, setPhonesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen)
  }, [navOpen])

  useEffect(() => {
    const onClick = (e) => {
      if (!headerRef.current?.contains(e.target)) {
        setOpenMenu(null)
        setPhonesOpen(false)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <header className={`banner ${scrolled ? 'scrolled' : ''}`} ref={headerRef}>
        <div className="header-top">
          <div className="container topbar">
            <a className="brand" href="/" aria-label="Weatherbys home">
              <img src={LOGO} alt="Weatherbys" />
            </a>

            <div className="nav-controls">
              <button className="icon-btn search-toggle" aria-label="Search" onClick={() => setSearchOpen(true)}>
                <svg viewBox="0 0 512 512">
                  <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208z" />
                </svg>
              </button>

              <button className="icon-btn" aria-label="Call us" onClick={() => setPhonesOpen((v) => !v)}>
                <svg viewBox="0 0 512 512">
                  <path d="M136.2 275.2c16.4-7 35.4-2.4 46.7 11.4l33.2 40.6c46-26.7 84.4-65.1 111.1-111.1L286.7 183c-13.8-11.3-18.5-30.3-11.4-46.7l48-112C330.8 6.7 349.7-3.1 368.4 .9l112 24C498.8 28.8 512 45.1 512 64c0 236.7-183.5 430.5-416 446.9-6.1 .2-12.1 .4-18.3 .4-18.9 0-35.2-13.2-39.1-31.6l-24-112c-4-18.7 5.8-37.6 23.4-45.1l112-48z" />
                </svg>
              </button>

              <div className={`phone-numbers ${phonesOpen ? 'open' : ''}`}>
                <ul>
                  {PHONES.map((p) => (
                    <li key={p.number}>
                      <h3>{p.title}</h3>
                      <a href={p.href}>{p.number}</a>
                    </li>
                  ))}
                </ul>
                <a className="btn btn-outline" style={{ width: '100%' }} href="/contact-us">Contact us</a>
              </div>

              <a className="btn btn-login" href="/login">Login</a>

              <button className="hamburger" aria-label="Open menu" onClick={() => setNavOpen(true)}>
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>

        <div className="header-bottom">
          <nav className={`nav-primary ${navOpen ? 'open' : ''}`} aria-label="Primary">
            <div className="drawer-top">
              <a className="brand" href="/" aria-label="Weatherbys home">
                <img src={LOGO} alt="Weatherbys" />
              </a>
              <button className="drawer-close" aria-label="Close menu" onClick={() => setNavOpen(false)}>
                <Cross />
              </button>
            </div>

            <ul className="nav">
              {NAV.map((group) => (
                <li key={group.label} className={openMenu === group.label ? 'open' : ''}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      setOpenMenu(openMenu === group.label ? null : group.label)
                    }}
                  >
                    {group.label} <Chevron />
                  </a>

                  <div className="megamenu">
                    <div className="mm-title">{group.label}</div>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}><a href="#">{item}</a></li>
                      ))}
                    </ul>
                    {group.secondary && (
                      <>
                        <div className="mm-title" style={{ marginTop: 16 }}>{group.secondaryTitle}</div>
                        <ul>
                          {group.secondary.map((item) => (
                            <li key={item}><a href="#">{item}</a></li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer-actions">
              <a className="btn btn-outline" href="/contact-us">Call us</a>
              <a className="btn" href="/login">Login</a>
            </div>
          </nav>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
