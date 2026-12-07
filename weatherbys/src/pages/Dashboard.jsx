import { useEffect, useState } from 'react'

const ACCOUNTS = [
  { name: 'Private Current Account', sort: '83-91-55', num: '12345678', balance: '57,380.15', ccy: 'GBP', type: 'Current' },
  { name: 'Sterling Savings', sort: '83-91-55', num: '44120983', balance: '104,980.10', ccy: 'GBP', type: 'Savings' },
  { name: 'US Dollar Current', sort: '83-91-55', num: '77820145', balance: '6,240.00', ccy: 'USD', type: 'Currency' },
]

const TX = [
  { who: 'Larry Watson', when: 'Today', amount: '1,400.00', after: '58,780.15' },
  { who: 'Waitrose Edinburgh', when: 'Today', amount: '64.20', after: '57,380.15', out: true },
  { who: 'Larry Watson', when: 'Yesterday', amount: '250.00', after: '57,444.35' },
  { who: 'Scottish Power', when: 'Yesterday', amount: '128.40', after: '57,194.35', out: true },
  { who: 'Hampden & Co', when: '10 Aug', amount: '4,120.00', after: '57,322.75' },
]

const UPCOMING = [
  { who: 'Scottish Power', when: '18 Aug', amount: '£128.40' },
  { who: 'Standing order — Savings', when: '1 Sep', amount: '£2,000.00' },
  { who: 'Card payment — BA', when: '4 Sep', amount: '£612.00' },
]

const PAYEES = [
  { name: 'Larry Watson', detail: '83-91-55 · 88112233' },
  { name: 'Mhairi Campbell', detail: '60-12-44 · 40119922' },
  { name: 'HMRC', detail: '08-32-10 · 12001039' },
]

const Gauge = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M4 17a8 8 0 1 1 16 0" />
    <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M12 16l4.2-5" />
  </svg>
)

function Toggle({ label, hint, on: initial }) {
  const [on, setOn] = useState(initial)
  return (
    <div className="st-row">
      <div><p>{label}</p>{hint && <small>{hint}</small>}</div>
      <button className={`sw ${on ? 'on' : ''}`} role="switch" aria-checked={on} aria-label={label} onClick={() => setOn(!on)}><span /></button>
    </div>
  )
}

function Splash() {
  useEffect(() => {
    const s = document.getElementById('boot-splash')
    let fade
    const hold = setTimeout(() => {
      if (!s) return
      s.classList.add('done')
      fade = setTimeout(() => s.remove(), 500)
    }, 2500)
    return () => { clearTimeout(hold); clearTimeout(fade) }
  }, [])
  return null
}

function Home({ go }) {
  return (
    <div className="db-body">
      <p className="db-greet">Good afternoon, Mr Hampden</p>

      <section className="db-total">
        <span className="db-total-label">Total balance</span>
        <p className="db-total-fig">£168,600.25</p>
        <p className="db-total-meta">Across 3 accounts · updated 09:42</p>
      </section>

      <div className="db-quick">
        {[['Pay', 'M5 12h14M13 6l6 6-6 6'], ['Transfer', 'M5 9h12l-3.5-3.5M19 15H7l3.5 3.5'], ['Statements', 'M7 3h7l5 5v13H7z'], ['Messages', 'M4 5h16v11H9l-4 4V5z']].map(([l, d]) => (
          <button key={l} onClick={() => go(l === 'Pay' || l === 'Transfer' ? 'payments' : 'services')}>
            <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d={d} /></svg>
            <span>{l}</span>
          </button>
        ))}
      </div>

      <h2 className="db-label">Your accounts</h2>
      <div className="db-accounts">
        {ACCOUNTS.map((a) => (
          <a className="db-account" key={a.num} href="/dashboard/account">
            <span className="db-account-top">
              <span className="db-account-type">{a.type}</span>
              <span className="db-account-name">{a.name}</span>
            </span>
            <span className="db-account-fig"><em>{a.ccy}</em>{a.balance}</span>
            <span className="db-account-meta">{a.sort} · ···· {a.num.slice(-4)}</span>
          </a>
        ))}
      </div>

      <h2 className="db-label">Upcoming</h2>
      <ul className="db-list">
        {UPCOMING.map((u) => (
          <li key={u.who}><span>{u.who}<small>{u.when}</small></span><b>{u.amount}</b></li>
        ))}
      </ul>

      <h2 className="db-label">Recent activity</h2>
      <ul className="db-list">
        {TX.slice(0, 4).map((t) => (
          <li key={t.who + t.when}><span>{t.who}<small>{t.when}</small></span><b className={t.out ? 'out' : 'in'}>{t.out ? '−' : '+'}£{t.amount}</b></li>
        ))}
      </ul>

      <div className="db-banker">
        <p className="db-banker-k">Your banker</p>
        <p className="db-banker-n">Eleanor Ross</p>
        <p className="db-banker-m">Direct line 0131 285 2020 · usually replies within 2 hours</p>
        <button className="db-banker-b" onClick={() => go('contact')}>Send a message</button>
      </div>
    </div>
  )
}

function Payments() {
  const [tab, setTab] = useState('pay')
  return (
    <div className="db-body">
      <h2 className="db-sub">Payments</h2>
      <div className="db-seg">
        {[['pay', 'Pay someone'], ['move', 'Move money'], ['so', 'Standing orders']].map(([id, l]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>

      {tab !== 'so' ? (
        <form className="db-form" onSubmit={(e) => e.preventDefault()}>
          {tab === 'move' && (
            <label className="f"><span>From account</span><select><option>Private Current Account — £57,380.15</option><option>Sterling Savings — £104,980.10</option></select></label>
          )}
          <label className="f"><span>{tab === 'move' ? 'To account' : 'Payee'}</span><select><option>{tab === 'move' ? 'Sterling Savings — £104,980.10' : 'Select a payee'}</option>{tab === 'pay' && PAYEES.map((p) => <option key={p.name}>{p.name} — {p.detail}</option>)}</select></label>
          <label className="f"><span>Amount</span><input inputMode="decimal" placeholder="0.00" /></label>
          <label className="f"><span>Reference</span><input placeholder="Optional" /></label>
          <label className="f"><span>Date</span><input type="date" /></label>
          <button className="db-cta">Continue</button>
        </form>
      ) : (
        <ul className="db-list">
          <li><span>Standing order — Savings<small>£2,000.00 monthly · next 1 Sep</small></span><b>Active</b></li>
          <li><span>Scottish Power<small>£128.40 monthly · next 18 Aug</small></span><b>Active</b></li>
        </ul>
      )}

      <h2 className="db-label">Payees</h2>
      <ul className="db-list">
        {PAYEES.map((p) => <li key={p.name}><span>{p.name}<small>{p.detail}</small></span><b>Edit</b></li>)}
      </ul>
    </div>
  )
}

function Accounts() {
  return (
    <div className="db-body">
      <h2 className="db-sub">Accounts</h2>
      {ACCOUNTS.map((a) => (
        <a className="db-account" key={a.num} href="/dashboard/account">
          <span className="db-account-top"><span className="db-account-type">{a.type}</span><span className="db-account-name">{a.name}</span></span>
          <span className="db-account-fig"><em>{a.ccy}</em>{a.balance}</span>
          <span className="db-account-meta">{a.sort} · {a.num}</span>
        </a>
      ))}
      <h2 className="db-label">Open a new account</h2>
      <ul className="db-list">
        <li><span>Fixed term deposit<small>1–24 months, from £50,000</small></span><b>Enquire</b></li>
        <li><span>Multi-currency account<small>GBP, USD, EUR, CHF</small></span><b>Enquire</b></li>
      </ul>
    </div>
  )
}

function Services() {
  const items = ['Statements & documents', 'Cards', 'Apple Pay & Google Pay', 'International payments', 'Cheque deposit', 'Exchange rate calculator', 'Open banking', 'Bereavement support']
  return (
    <div className="db-body">
      <h2 className="db-sub">Services</h2>
      <div className="db-tiles">
        {items.map((i) => <a key={i} href="#">{i}</a>)}
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="db-body">
      <h2 className="db-sub">Contact</h2>
      <div className="db-banker">
        <p className="db-banker-k">Your private banker</p>
        <p className="db-banker-n">Eleanor Ross</p>
        <p className="db-banker-m">0131 285 2020 · eleanor.ross@hampdenbank.com</p>
        <p className="db-banker-m">20/21 Charlotte Square, Edinburgh EH2 4DF</p>
      </div>
      <h2 className="db-label">Secure message</h2>
      <form className="db-form" onSubmit={(e) => e.preventDefault()}>
        <label className="f"><span>Subject</span><input placeholder="What is this about?" /></label>
        <label className="f"><span>Message</span><textarea rows="4" placeholder="Never include your full password or one-time codes." /></label>
        <button className="db-cta">Send securely</button>
      </form>
      <h2 className="db-label">24-hour lines</h2>
      <ul className="db-list">
        <li><span>Card help centre<small>Lost or stolen card</small></span><b>0345 601 1107</b></li>
        <li><span>Fraud team<small>Report suspicious activity</small></span><b>0345 601 1108</b></li>
      </ul>
    </div>
  )
}

function Settings() {
  return (
    <div className="db-body">
      <h2 className="db-sub">Settings</h2>

      <h3 className="st-h">Profile</h3>
      <form className="db-form" onSubmit={(e) => e.preventDefault()}>
        <label className="f"><span>Name</span><input defaultValue="Mr Jamie Hampden" /></label>
        <label className="f"><span>Email</span><input defaultValue="jamie.hampden@example.com" /></label>
        <label className="f"><span>Mobile</span><input defaultValue="07700 900123" /></label>
        <button className="db-cta">Save profile</button>
      </form>

      <h3 className="st-h">Security</h3>
      <div className="st-box">
        <div className="st-row"><div><p>Password</p><small>Last changed 42 days ago</small></div><button className="st-link">Change</button></div>
        <Toggle label="Face ID / fingerprint" hint="Sign in without typing your password" on />
        <Toggle label="Two-factor authentication" hint="Required for new payees" on />
        <Toggle label="Confirm payments over £1,000" hint="Extra check in the app" on />
      </div>

      <h3 className="st-h">Notifications</h3>
      <div className="st-box">
        <Toggle label="Payment received" on />
        <Toggle label="Card used abroad" on />
        <Toggle label="Low balance alerts" />
        <Toggle label="Product news" />
      </div>

      <h3 className="st-h">Statements</h3>
      <div className="st-box">
        <Toggle label="Paperless statements" hint="Downloadable for 7 years" on />
      </div>

      <h3 className="st-h">Trusted devices</h3>
      <ul className="db-list">
        <li><span>iPhone 15<small>Edinburgh · this device</small></span><b>Current</b></li>
        <li><span>MacBook Pro<small>Edinburgh · 2 days ago</small></span><b>Remove</b></li>
      </ul>

      <h3 className="st-h">Session</h3>
      <ul className="db-list">
        <li><span>Signed in as<small>Jamie Test7</small></span><b>User ID</b></li>
      </ul>
    </div>
  )
}

function EditDash() {
  return (
    <div className="db-body">
      <h2 className="db-sub">Edit dashboard</h2>
      <p className="db-note">Choose what appears on your home screen.</p>
      <div className="st-box">
        <Toggle label="Total balance" on />
        <Toggle label="Quick actions" on />
        <Toggle label="Accounts" on />
        <Toggle label="Upcoming payments" on />
        <Toggle label="Recent activity" on />
        <Toggle label="Your banker" on />
        <Toggle label="Insights and spending" />
      </div>
    </div>
  )
}

function Menu({ onPick, onClose, onLogout }) {
  const rows = [
    ['Dashboard', 'home'], ['Edit dashboard', 'edit'], ['Accounts', 'accounts'],
    ['Payments', 'payments'], ['Services', 'services'],
  ]
  return (
    <div className="db-menu-wrap">
      <div className="db-menu">
        <div className="db-menu-head">
          <span className="db-menu-icon"><Gauge /></span>
          <span className="db-menu-title">Dashboard</span>
          <button className="db-menu-close" aria-label="Close menu" onClick={onClose}>&#10005;</button>
        </div>
        <nav className="db-menu-list">
          {rows.map(([l, v]) => <button key={v} onClick={() => onPick(v)}>{l}</button>)}
          <button className="db-menu-icon-row" onClick={() => onPick('contact')}>
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.7" /><path fill="none" stroke="currentColor" strokeWidth="1.7" d="M5 20c0-3.3 3.1-5.4 7-5.4s7 2.1 7 5.4" /></svg>
            Contact
          </button>
          <button className="db-menu-icon-row" onClick={() => onPick('settings')}>
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path fill="none" stroke="currentColor" strokeWidth="1.7" d="M12 3l1.4 2 2.4-.6 1 2.3 2.3 1-.6 2.4 2 1.4-2 1.4.6 2.4-2.3 1-1 2.3-2.4-.6L12 21l-1.4-2-2.4.6-1-2.3-2.3-1 .6-2.4L3.5 12l2-1.4-.6-2.4 2.3-1 1-2.3 2.4.6z" /></svg>
            Settings
          </button>
        </nav>
        <button className="db-logout" onClick={onLogout}>
          <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 3v9" /><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M6.5 6.5a8 8 0 1 0 11 0" /></svg>
          <span><small>Logged in as Jamie Test7</small>Logout</span>
        </button>
      </div>
      <button className="db-scrim" aria-label="Close menu" onClick={onClose} />
    </div>
  )
}

function AccountDetail() {
  const [tab, setTab] = useState('tx')
  return (
    <main className="acc">
      <Splash />
      <header className="acc-head">
        <a href="/dashboard" aria-label="Back"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" /></svg></a>
        <div className="acc-head-mid"><h1>Current Account</h1><p>83-91-55 &middot; 12345678</p></div>
        <button aria-label="Filter"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" d="M4 8h16M7 14h10" /></svg></button>
      </header>
      <section className="acc-balance">
        <p className="acc-amount">£57,380.15</p>
        <p className="acc-avail">Balance after pending</p>
        <p className="acc-od">Overdraft limit £5,000</p>
        <div className="acc-actions">
          <button><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg><span>Payment</span></button>
          <button><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 9h12l-3.5-3.5M19 15H7l3.5 3.5" /></svg><span>Move money</span></button>
        </div>
      </section>
      <div className="acc-tabs">
        <button className={tab === 'tx' ? 'on' : ''} onClick={() => setTab('tx')}>Transactions</button>
        <button className={tab === 'details' ? 'on' : ''} onClick={() => setTab('details')}>Account details</button>
      </div>
      {tab === 'tx' ? (
        <div className="acc-list">
          <p className="acc-month">Aug 2023</p>
          {TX.map((t) => (
            <div className="acc-row" key={t.who + t.when}>
              <span className="acc-arrow"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M20 12H5M11 6l-6 6 6 6" /></svg></span>
              <span className="acc-who">{t.who}<small>{t.when}</small></span>
              <span className="acc-amt">£{t.amount}<small>£{t.after}</small></span>
            </div>
          ))}
        </div>
      ) : (
        <div className="acc-list acc-details">
          <p><strong>Sort code</strong> 83-91-55</p>
          <p><strong>Account number</strong> 12345678</p>
          <p><strong>IBAN</strong> GB00 HAMP 8391 5512 3456 78</p>
          <p><strong>BIC</strong> HAMPGB2L</p>
        </div>
      )}
    </main>
  )
}

export default function Dashboard() {
  const [menu, setMenu] = useState(false)
  const [view, setView] = useState('home')
  const [logout, setLogout] = useState(false)

  if (window.location.pathname.replace(/\/$/, '') === '/dashboard/account') return <AccountDetail />

  const pick = (v) => { setView(v); setMenu(false) }
  const titles = { home: 'Dashboard', edit: 'Edit dashboard', accounts: 'Accounts', payments: 'Payments', services: 'Services', contact: 'Contact', settings: 'Settings' }

  return (
    <main className="db">
      <Splash />
      <header className="db-top">
        <button className="db-back" aria-label="Back to dashboard" onClick={() => setView('home')} hidden={view === 'home'}>
          <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="db-top-icon"><Gauge /></span>
        <h1>{titles[view]}</h1>
        <button className="db-burger" aria-label="Menu" onClick={() => setMenu(true)}><span /><span /><span /></button>
      </header>

      {view === 'home' && <Home go={pick} />}
      {view === 'payments' && <Payments />}
      {view === 'accounts' && <Accounts />}
      {view === 'services' && <Services />}
      {view === 'contact' && <Contact />}
      {view === 'settings' && <Settings />}
      {view === 'edit' && <EditDash />}

      {menu && <Menu onPick={pick} onClose={() => setMenu(false)} onLogout={() => { setMenu(false); setLogout(true) }} />}

      {logout && (
        <div className="db-modal-wrap">
          <div className="db-modal" role="dialog" aria-modal="true">
            <h2>Log out?</h2>
            <p>You'll need your User ID and password to sign back in.</p>
            <div className="db-modal-b">
              <button onClick={() => setLogout(false)}>Cancel</button>
              <button className="primary" onClick={() => window.location.assign('/login')}>Log out</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
