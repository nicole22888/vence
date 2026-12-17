import { useEffect } from 'react'

export function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Hampden Bank (Demo)` : 'Hampden Bank — Demo'
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
