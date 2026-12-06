import { useState } from 'react'
import { TABS, FSCS_BADGE, STORE_BADGES } from '../data'

function Faq({ items, heading }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="accordion">
      <div className="container">
        <div className="accordion-inner">
          {heading
            ? <><h2 className="section-title">{heading}</h2><h3 className="faq-sub">Frequently Asked Questions</h3></>
            : <h2 className="faq-sub">Frequently Asked Questions</h2>}
          {items.map((f, i) => (
            <div className="accordion-item" key={f.q}>
              <button
                className="accordion-btn"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {f.q}
                <span className="accordion-sign" aria-hidden="true">{open === i ? '\u2212' : '+'}</span>
              </button>
              <div className="accordion-body" hidden={open !== i}>
                <p>{f.a}</p>
                {f.links && f.links.map((l) => (
                  <p key={l.href}><a href={l.href}>{l.label}</a></p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <section className="module bg-white">
      <div className="container">
        <h2 className="section-title">Digital banking</h2>
        <div className="copy offset">
          <p>Our mobile apps and online banking provide you with the flexibility to manage your accounts and cards at your convenience, complementing the personal service you receive from your banker.</p>
          <p>Access your accounts and set up, make and manage payments quickly and easily from your desktop, tablet or smartphone.</p>
          <p>You can also enjoy all the benefits of your Hampden Bank Debit or Charge Card using Apple Pay and Google Pay.</p>

          <div className="title-decoration-top" style={{ marginTop: '2.4rem' }}>
            <h3>What you need</h3>
          </div>

          <div className="what-you-need">
            <div>
              <p>Our banking and card app are available to download to your smartphone from the Apple App Store and Google Play Store. The banking app is required to authenticate logins to online banking and to authorise transactions, helping to keep you safe from fraud.</p>
              <p>To register for digital banking, please contact your banker.</p>
            </div>
            <a className="badge-link" href="https://www.hampdenandco.com/content/hampden/content/FSCS_Nov_2020_online_leaflet.pdf" target="_blank" rel="noreferrer">
              <img src={FSCS_BADGE} alt="FSCS Protected" />
            </a>
          </div>

          <p>Designed for both Apple and Android phones, the app is available to download from your device's store.</p>
          <div className="store-badges">
            {STORE_BADGES.map((b) => (
              <a key={b.alt} href={b.href} target="_blank" rel="noreferrer"><img src={b.src} alt={b.alt} /></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Tabs() {
  const [active, setActive] = useState('one')
  const tab = TABS.find((t) => t.id === active)

  return (
    <section className="tabs">
      <div className="sticky-tabs">
        <div className="sticky-white">
          <div className="container">
            <div className="tab-list" role="tablist">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active === t.id}
                  className={`tab-link ${active === t.id ? 'active' : ''}`}
                  onClick={() => setActive(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="tab-panel">
        <div className="container">
          <h2 className="section-title">{tab.label}</h2>
          <div className="offset">
            <div className="copy"><p>{tab.intro}</p></div>
            {tab.rows.map((r) => (
              <div className="highlight" key={r.title}>
                <div className="highlight-row">
                  <div className="highlight-icon"><img src={r.icon} alt="" /></div>
                  <h3>{r.title}</h3>
                  <p>{r.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Faq items={tab.faqs} heading={tab.faqHeading} />
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className="closing">
      <div className="container">
        <div className="copy offset"><p>For more information and to register for digital banking, contact your banker.</p></div>
      </div>
    </section>
  )
}
