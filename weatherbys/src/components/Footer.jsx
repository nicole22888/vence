import { useEffect, useState } from 'react'
import { FORMS, LOGO } from '../data'

export default function Footer() {
  const [showCookies, setShowCookies] = useState(true)
  const [form, setForm] = useState(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setForm(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <footer className="content-info">
        <div className="container">
          <div className="footer-logo">
            <img src={LOGO} alt="Weatherbys" />
          </div>

          <h2>Become a client</h2>
          <div className="pardot-buttons">
            <button className="btn btn-outline btn-narrow" onClick={() => setForm(FORMS.private)}>Private Bank</button>
            <button className="btn btn-outline btn-narrow" onClick={() => setForm(FORMS.racing)}>Racing Bank</button>
            <button className="btn btn-outline btn-narrow" onClick={() => setForm(FORMS.business)}>Business Bank</button>
          </div>

          <div className="footer-nav">
            <div>
              <h3>Group</h3>
              <ul>
                <li><a href="https://www.weatherbys.co.uk/">Weatherbys Ltd</a></li>
                <li><a href="https://www.arklefinance.co.uk/">Arkle Finance</a></li>
                <li><a href="/about-us/corporate-information/">Corporate information</a></li>
              </ul>
            </div>
            <div>
              <h3>Useful links</h3>
              <ul>
                <li><a href="/help-and-support/">Help &amp; support</a></li>
                <li><a href="/careers/">Careers</a></li>
                <li><a href="/media-relations/">Press &amp; media relations</a></li>
              </ul>
            </div>
            <div>
              <h3>Policies and legal information</h3>
              <ul>
                <li><a href="/terms-conditions/">Website terms &amp; conditions</a></li>
                <li><a href="/privacy-policy/">Privacy Policy</a></li>
                <li><a href="/app/uploads/2026/06/Weatherbys-Bank-Ltd-Gender-Pay-Gap-Report-2025.pdf">Gender Pay Gap</a></li>
                <li><a href="/complaints/">How to complain</a></li>
                <li><a href="/home/modern-slavery-statement/">Modern Slavery Statement</a></li>
                <li><a href="/supplier-code-of-conduct-v1-0/">Supplier Code of Conduct</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setShowCookies(true) }}>Cookie Settings</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-disclaimer">
            <p>
              Weatherbys Bank Ltd is registered at Sanders Road Wellingborough Northamptonshire NN8 4BX.
              Registered Number: 2943300. Weatherbys Bank Limited is authorised by the Prudential Regulation
              Authority and regulated by the Financial Conduct Authority and the Prudential Regulation
              Authority. Financial Services Register number: 204571. Weatherbys Private Bank, Weatherbys Racing
              Bank and Weatherbys Business Bank are trading names of Weatherbys Bank Limited.
            </p>
          </div>
        </div>
      </footer>

      <div className={`pardot-modal ${form ? 'open' : ''}`} role="dialog" aria-modal="true">
        <div className="pardot-modal-inner">
          <div className="pardot-modal-head">
            <h5>{form?.title}</h5>
            <button aria-label="Close" onClick={() => setForm(null)}>&times;</button>
          </div>
          {form && <iframe src={form.url} title={form.title} />}
        </div>
      </div>

      {showCookies && (
        <div className="cookie-banner">
          <div className="cookie-inner">
            <div>
              <h4>Cookie consent</h4>
              <p>
                We use cookies to optimise site functionality and enhance your experience. You can find out
                more about which cookies we use and how to switch them off by clicking Cookie Settings.
              </p>
            </div>
            <div className="cookie-actions">
              <button className="ghost" onClick={() => setShowCookies(false)}>Cookie Settings</button>
              <button className="solid" onClick={() => setShowCookies(false)}>Accept Cookies</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
