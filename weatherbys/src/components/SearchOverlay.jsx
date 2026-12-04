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
    <div className={`search-ui ${open ? 'open' : ''}`}>
      <div className="search-ui-inner">
        <div className="search-ui-close">
          <button aria-label="Close search" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <svg viewBox="0 0 512 512" aria-hidden="true">
            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208z" />
          </svg>
          <input ref={inputRef} type="search" placeholder="Search …" aria-label="Search" />
          <button className="btn" type="submit">Search</button>
        </form>
      </div>
    </div>
  )
}
