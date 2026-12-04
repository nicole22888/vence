import { INSIGHTS_HORIZONTAL, INSIGHTS_VERTICAL, TILES } from '../data'

const Arrow = () => (
  <svg viewBox="0 0 512 512">
    <path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" />
  </svg>
)

export function Notification() {
  return (
    <div className="notification">
      <div className="container">
        <p>The Weatherbys Bank base rate is currently 4.00%. <a href="#">Find out more</a>.</p>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <div className="container central-content-column">
      <div className="inner">
        <h1>Welcome to Weatherbys, people-first banking</h1>
        <div className="introduction">
          <p>
            We’ve been a family business since 1770, evolving over the centuries into a group that now
            includes <a href="#">Weatherbys Private Bank</a>, <a href="#">Weatherbys Business Bank</a> and{' '}
            <a href="#">Weatherbys Racing Bank</a>.
          </p>
        </div>
        <p>
          At the heart of everything we do is the idea that banking should be personal. We take time to
          understand what matters to you most and then stand with you as a constant presence as you move
          through life.
        </p>
        <p>
          Whether you join our Private Bank, Business Bank or Racing Bank, or choose to use our asset finance
          company, we will support you with thoughtful, personal service built on mutual respect. Because we
          believe you’re not just choosing a bank, you’re joining a family.
        </p>
        <p><strong>Welcome to banking that knows you.</strong></p>
      </div>
    </div>
  )
}

export function Tiles() {
  return (
    <div className="container">
      <div className="tiles">
        {TILES.map((t) => (
          <div key={t.title} className={`tile tile-${t.theme}`}>
            <a href="#">
              <div className="tile-image" style={{ backgroundImage: `url('${t.image}')` }} />
              <div className="tile-text">
                <h3><span>{t.title}</span> <Arrow /></h3>
                <div className="copy">{t.copy}</div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Insights() {
  return (
    <div className="container insight-listing">
      <h2>Latest insights</h2>
      <div className="cards-row">
        <div className="cards-col">
          {INSIGHTS_HORIZONTAL.map((c) => (
            <div key={c.title} className="card horizontal-card">
              <a href="#">
                <div className="card-text">
                  <div>
                    <span className="term">{c.term}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <div className="card-meta">{c.meta}</div>
                </div>
                <div className="card-image" style={{ backgroundImage: `url('${c.image}')` }} />
              </a>
            </div>
          ))}
        </div>

        <div className="cards-col two">
          {INSIGHTS_VERTICAL.map((c) => (
            <div key={c.title} className="card vertical-card">
              <a href="#">
                <div className="card-image" style={{ backgroundImage: `url('${c.image}')` }} />
                <div className="card-text">
                  <div>
                    <span className="term">{c.term}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <div className="card-meta">{c.meta}</div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
      <a className="btn" href="#">View all</a>
    </div>
  )
}

export function BackToTop() {
  return (
    <div className="back-to-top-container">
      <div className="back-to-top">
        <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg viewBox="0 0 512 512">
            <path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
