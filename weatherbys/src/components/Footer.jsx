import { FOOTER_COLUMNS } from '../data'

const COLS = FOOTER_COLUMNS.map((c) =>
  c.title === 'Website Terms'
    ? { ...c, links: [...c.links, { label: 'YourTreasurer-Due-Diligence-Assessment', href: '#' }] }
    : c
)

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <h2>More useful links</h2>

          <div className="footer-grid">
            {COLS.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <a href="/" className="footer-logo" aria-label="Hampden Bank">
              <img src="/crest-white.svg" alt="" />
              <span className="wordmark">Hampden Bank</span>
            </a>
            <p className="legal">© 2026 Authorised by the Prudential Regulation Authority and regulated by the Financial Conduct Authority and the Prudential Regulation Authority. Hampden &amp; Co plc (trading as Hampden Bank) is registered in Scotland with company registration number SC386922. Our registered office is at 20/21 Charlotte Square, Edinburgh EH2 4DF</p>
            <div className="social-links">
              <span>Follow us on</span>
              <span className="social-row">
                <a href="https://www.linkedin.com/company/hampdenbank/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 28"><path fill="currentColor" d="M5.45 9.77v15.48H.3V9.77h5.15zM5.78 4.98C5.8 6.47 4.67 7.65 2.87 7.65h-.03c-1.73 0-2.84-1.19-2.84-2.67C0 3.46 1.16 2.3 2.91 2.3c1.76 0 2.86 1.16 2.87 2.68zM24 16.38v8.87h-5.14v-8.28c0-2.08-.75-3.5-2.61-3.5-1.42 0-2.27.95-2.64 1.88-.13.34-.17.8-.17 1.26v8.64H8.3c.06-14.03 0-15.48 0-15.48h5.14v2.25h-.03c.67-1.06 1.89-2.61 4.67-2.61 3.39 0 5.92 2.22 5.92 6.97z" /></svg></a>
                <a href="https://www.instagram.com/hampdenbank" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 5.68a4.16 4.16 0 1 0 0 8.32 4.16 4.16 0 0 0 0-8.32zm0 6.86a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm5.3-7.02a.97.97 0 1 1-1.94 0 .97.97 0 0 1 1.94 0z" /></svg></a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
