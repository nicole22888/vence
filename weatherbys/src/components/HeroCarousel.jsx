import { useEffect, useState } from 'react'
import { SLIDES } from '../data'

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = SLIDES.length

  const go = (n) => setIndex(((n % total) + total) % total)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 3000)
    return () => clearInterval(t)
  }, [paused, total, index])

  return (
    <div className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {SLIDES.map((s) => (
          <div key={s.title} className={`slide slide-colour-${s.theme}`} style={{ backgroundImage: `url('${s.image}')` }}>
            <div className="slide-mobile-image" style={{ backgroundImage: `url('${s.image}')` }} />
            <div className={`slide-text-wrapper ${s.align === 'center' ? 'slide-text-center' : ''}`}>
              <div className="slide-text">
                <h2>{s.title}</h2>
                <p>{s.copy}</p>
                <a className="btn btn-white" href={s.href}>{s.cta}</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-arrow prev" aria-label="Previous slide" onClick={() => go(index - 1)}>&#8249;</button>
      <button className="carousel-arrow next" aria-label="Next slide" onClick={() => go(index + 1)}>&#8250;</button>

      <div className="carousel-dots">
        {SLIDES.map((s, i) => (
          <button key={s.title} className={i === index ? 'active' : ''} aria-label={`${i + 1} of ${total}`} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  )
}
