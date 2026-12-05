import { useEffect, useRef } from 'react'

export default function SearchOverlay({ open, onClose }) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60)
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className={`search-modal ${open ? 'open' : ''}`} role="dialog" aria-modal="true">
      <div className="search-modal-inner">
        <button className="search-close" aria-label="Close" onClick={onClose}>&times;</button>
        <h2 className="sr-only">Search</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="search-field">
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M13.333 0c-7.364 0-13.333 5.97-13.333 13.333s5.97 13.333 13.333 13.333c2.623 0 5.07-0.758 7.132-2.066l6.709 6.696c1.226 1.05 3.072 0.907 4.122-0.319 0.937-1.095 0.937-2.709 0-3.803l-6.696-6.709c1.308-2.063 2.066-4.509 2.066-7.132 0-7.364-5.97-13.333-13.333-13.333zM13.333 23.111c-5.4 0-9.778-4.378-9.778-9.778s4.378-9.778 9.778-9.778c5.4 0 9.778 4.378 9.778 9.778s-4.378 9.778-9.778 9.778z" />
            </svg>
            <input ref={inputRef} type="search" placeholder="Search" aria-label="Search" />
          </div>
        </form>
      </div>
    </div>
  )
}
