import { useEffect } from 'react'

export default function SearchOverlay({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-panel">
        <button className="search-close" aria-label="Close search" onClick={onClose}>&#10005;</button>
        <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
          <svg className="search-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13.333 0a13.333 13.333 0 0 1 10.26 21.85l6.7 6.696a1.333 1.333 0 0 1-1.886 1.886l-6.696-6.709A13.333 13.333 0 1 1 13.333 0zm0 2.667a10.667 10.667 0 1 0 0 21.333 10.667 10.667 0 0 0 0-21.333z" /></svg>
          <label htmlFor="search-input" className="sr-only">Search</label>
          <input id="search-input" className="search-input" type="search" placeholder="Search" autoFocus />
          <button className="btn btn-dark search-submit" type="submit">
            <span className="btn-title">Search</span>
          </button>
        </form>
      </div>
    </div>
  )
}
