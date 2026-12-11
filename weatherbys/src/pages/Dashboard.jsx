import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { format, toPence } from '../lib/money'
import * as api from '../lib/api'
import Select from '../components/Select'
import ReceiptSheet from '../components/ReceiptSheet'
import TxSheet from '../components/TxSheet'
import StatementSheet from '../components/StatementSheet'

const Gauge = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M4 17a8 8 0 1 1 16 0" />
    <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M12 16l4.2-5" />
  </svg>
)

const Toggle = ({ label, hint, value, onChange }) => (
  <div className="st-row">
    <div><p>{label}</p>{hint && <small>{hint}</small>}</div>
    <button className={`sw ${value ? 'on' : ''}`} role="switch" aria-checked={value} aria-label={label} onClick={() => onChange(!value)}><span /></button>
  </div>
)

const Skel = () => <div className="sk" aria-hidden="true" />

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

function AccountDetail({ id, go }) {
  const [acc, setAcc] = useState(null)
  const [tx, setTx] = useState([])
  const [tab, setTab] = useState('tx')
  const [sheet, setSheet] = useState(null)

  useEffect(() => {
    if (!id) return
    api.account(id).then(setAcc)
    api.transactions(id).then(setTx)
  }, [id])

  if (!acc) return <div className="db-body"><Skel /></div>

  const pending = tx.filter((t) => t.status === 'pending').reduce((n, t) => n + (t.direction === 'debit' ? t.amount_pence : 0), 0)

  return (
    <div className="acc-body">
      <header className="acc-head">
        <button onClick={() => go('home')} aria-label="Back"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M15 5l-7 7 7 7" /></svg></button>
        <div className="acc-head-mid"><h1>{acc.name}</h1><p>{acc.sort_code} &middot; {acc.account_number}</p></div>
        <button aria-label="Filter"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M4 8h16M7 14h10" /></svg></button>
      </header>

      <section className="acc-balance">
        <p className="acc-amount">{format(acc.balance_pence, acc.currency)}</p>
        <p className="acc-avail">Balance after pending</p>
        {acc.overdraft_pence > 0 && <p className="acc-od">Overdraft limit {format(acc.overdraft_pence, acc.currency)}</p>}
        <div className="acc-actions">
          <button onClick={() => go('payments')}><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg><span>Payment</span></button>
          <button onClick={() => go('payments')}><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 9h12l-3.5-3.5M19 15H7l3.5 3.5" /></svg><span>Move money</span></button>
        </div>
      </section>

      <div className="acc-tabs">
        <button className={tab === 'tx' ? 'on' : ''} onClick={() => setTab('tx')}>Transactions</button>
        <button className={tab === 'details' ? 'on' : ''} onClick={() => setTab('details')}>Account details</button>
      </div>

      {tab === 'tx' ? (
        <div className="acc-list">
          {tx.length === 0 && <p className="db-note" style={{ padding: '1.2rem' }}>No transactions yet.</p>}
          {tx.map((t) => (
            <div className="acc-row" key={t.id}>
              <span className="acc-arrow"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d={t.direction === 'debit' ? 'M20 12H5M11 6l-6 6 6 6' : 'M4 12h15M13 6l6 6-6 6'} /></svg></span>
              <span className="acc-who">{t.counterparty || 'Transaction'}<small>{new Date(t.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}{t.status === 'pending' ? ' · pending' : ''}</small></span>
              <span className="acc-amt">{t.direction === 'debit' ? '−' : ''}{format(t.amount_pence, acc.currency)}<small>{t.running_balance_pence != null ? format(t.running_balance_pence, acc.currency) : ''}</small></span>
              <button className="acc-rcpt" aria-label="Receipt" onClick={() => setSheet(t)}>
                <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.6" d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6" /></svg>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="acc-list acc-details">
          <p><strong>Sort code</strong> {acc.sort_code}</p>
          <p><strong>Account number</strong> {acc.account_number}</p>
          <p><strong>Currency</strong> {acc.currency}</p>
          <p><strong>Daily limit</strong> {format(acc.daily_limit_pence, acc.currency)}</p>
        </div>
      )}

      {sheet && <ReceiptSheet payload={{ tx: sheet, account: acc }} onClose={() => setSheet(null)} />}
    </div>
  )
}

function Payments({ accounts, payeeList, onDone }) {
  const [tab, setTab] = useState('pay')
  const [form, setForm] = useState({ from: accounts[0]?.id ?? '', to: accounts[1]?.id ?? '', payee: '', amount: '', reference: '' })
  const [fresh, setFresh] = useState(false)
  const [intl, setIntl] = useState(false)
  const [np, setNp] = useState({ name: '', sort: '', number: '', iban: '', bic: '', country: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [receiptTx, setReceiptTx] = useState(null)
  const [receiptAcc, setReceiptAcc] = useState(null)
  const [showSheet, setShowSheet] = useState(false)
  const idem = useRef(crypto.randomUUID())

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const setN = (k) => (e) => setNp({ ...np, [k]: e.target.value })

  const [switching, setSwitching] = useState(false)

  function toggleFresh() {
    if (switching) return
    setSwitching(true)
    setTimeout(() => {
      setFresh((f) => !f)
      setSwitching(false)
    }, 1600)
  }

  const [confirm, setConfirm] = useState(null)
  const [pin, setPin] = useState('')

  function submit(e) {
    e.preventDefault()
    setErr('')
    const pence = toPence(form.amount)
    if (!pence) return setErr('Enter an amount')
    if (tab === 'pay' && !fresh && !form.payee) return setErr('Choose a payee or add a new one')
    if (tab === 'pay' && fresh && !np.name.trim()) return setErr('Enter the account name')

    const target = tab === 'pay'
      ? (fresh ? np.name : payeeList.find((p2) => p2.id === form.payee)?.name)
      : accounts.find((a) => a.id === form.to)?.name

    setPin('')
    setConfirm({ pence, target, tab })
  }

  async function pay() {
    if (pin.length !== 6) { setErr('Enter your 6-digit PIN'); return }
    setBusy(true)
    setErr('')
    await new Promise((r) => setTimeout(r, 2400))
    try {
      const res = confirm.tab === 'pay'
        ? (fresh
            ? await api.payExternal(form.from, np, confirm.pence, pin, form.reference, idem.current)
            : await api.payPayee(form.from, form.payee, confirm.pence, pin, form.reference, idem.current))
        : await api.transfer(form.from, form.to, confirm.pence, pin, form.reference, idem.current)

      if (res.error) throw new Error(res.error.message)

      const txId = res.data
      const row = txId ? await api.transaction(txId) : null
      if (row) { setReceiptTx(row); setReceiptAcc(accounts.find((a) => a.id === form.from)) }
      setReceipt({ amount: confirm.pence, ref: form.reference, name: confirm.target })
      setForm({ ...form, amount: '', reference: '', payee: '' })
      setNp({ name: '', sort: '', number: '', iban: '', bic: '', country: '' })
      setFresh(false)
      setConfirm(null)
      setPin('')
      idem.current = crypto.randomUUID()
      onDone()
    } catch (e2) {
      setErr(e2.message)
      if (e2.message.includes('PIN')) setPin('')
      if (e2.message.includes('locked')) { setConfirm(null); setPin(''); onDone() }
    } finally {
      setBusy(false)
    }
  }

  if (receipt) {
    return (
      <div className="db-body">
        <div className="db-receipt">
          <span className="db-receipt-tick">✓</span>
          <h2>Payment sent</h2>
          <p className="db-receipt-amt">{format(receipt.amount)}</p>
          {receipt.name && <p className="db-receipt-ref">To {receipt.name}</p>}
          {receipt.ref && <p className="db-receipt-ref">Reference {receipt.ref}</p>}
          <p className="db-note">It will appear on your statement shortly.</p>
          {receiptTx && (
            <button className="db-cta" style={{ marginBottom: '.6rem' }} onClick={() => setShowSheet(true)}>
              View receipt
            </button>
          )}
          <button className="db-cta db-cta-ghost" onClick={() => setReceipt(null)}>Make another payment</button>
        </div>

        {showSheet && receiptTx && receiptAcc && (
          <ReceiptSheet
            payload={{ tx: receiptTx, account: receiptAcc }}
            onClose={() => setShowSheet(false)}
          />
        )}
      </div>
    )
  }

  return (
    <div className="db-body">
      <div className="db-seg">
        {[['pay', 'Pay someone'], ['move', 'Move money']].map(([id, l]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>

      <form className="db-form" onSubmit={submit}>
        <div className="f"><span>From</span>
          <Select value={form.from} onChange={(v) => setForm({ ...form, from: v })}
            options={accounts.map((a) => ({ value: a.id, label: `${a.name} — ${format(a.balance_pence, a.currency)}` }))} />
        </div>

        {tab === 'pay' && !fresh && (
          <div className="f"><span>Payee</span>
            <Select value={form.payee} onChange={(v) => setForm({ ...form, payee: v })} placeholder="Select a payee"
              options={payeeList.map((p2) => ({ value: p2.id, label: `${p2.name} — ${p2.iban || `${p2.sort_code} · ${p2.account_number}`}` }))} />
          </div>
        )}

        {tab === 'pay' && (
          <button
            type="button"
            className="db-addpayee"
            onClick={toggleFresh}
            disabled={switching}
            aria-busy={switching}
          >
            {switching
              ? <span className="db-addpayee-busy"><span className="dot" />Loading…</span>
              : fresh ? '← Use a saved payee' : '+ Pay a new account'}
          </button>
        )}

        {tab === 'pay' && fresh && (
          <>
            <label className="f"><span>Account name</span><input value={np.name} onChange={setN('name')} placeholder="Who are you paying?" required /></label>

            <div className="db-seg db-seg-sm">
              <button type="button" className={!intl ? 'on' : ''} onClick={() => setIntl(false)}>UK</button>
              <button type="button" className={intl ? 'on' : ''} onClick={() => setIntl(true)}>International</button>
            </div>

            {intl ? (
              <>
                <label className="f"><span>Country</span><input value={np.country} onChange={setN('country')} placeholder="e.g. France" required /></label>
                <label className="f"><span>IBAN</span><input value={np.iban} onChange={setN('iban')} placeholder="FR76 3000 6000 0112 3456 7890 189" required /></label>
                <label className="f"><span>BIC / SWIFT</span><input value={np.bic} onChange={setN('bic')} placeholder="ABCDEFGH" required /></label>
              </>
            ) : (
              <>
                <label className="f"><span>Sort code</span><input value={np.sort} onChange={setN('sort')} placeholder="00-00-00" required /></label>
                <label className="f"><span>Account number</span><input value={np.number} onChange={setN('number')} placeholder="12345678" inputMode="numeric" required /></label>
              </>
            )}
          </>
        )}

        {tab === 'move' && (
          <div className="f"><span>To</span>
            <Select value={form.to} onChange={(v) => setForm({ ...form, to: v })}
              options={accounts.filter((a) => a.id !== form.from).map((a) => ({ value: a.id, label: a.name }))} />
          </div>
        )}

        <label className="f"><span>Amount</span><input inputMode="decimal" placeholder="0.00" value={form.amount} onChange={set('amount')} required /></label>
        <label className="f"><span>Reference</span><input placeholder="Optional" value={form.reference} onChange={set('reference')} maxLength={18} /></label>

        {err && <p className="login-error" role="alert">{err}</p>}
        <button className="db-cta" disabled={busy}>{busy ? 'Sending…' : 'Continue'}</button>
      </form>

      {confirm && (
        <div className="pin-wrap">
          <div className="pin-sheet" role="dialog" aria-modal="true" aria-label="Confirm payment">
            <h2>Confirm payment</h2>
            <p className="pin-amt">{format(confirm.pence)}</p>
            <p className="pin-to">To {confirm.target}</p>
            {form.reference && <p className="pin-ref">Reference {form.reference}</p>}

            {busy ? (
              <div className="pin-processing">
                <span className="pin-spin" aria-hidden="true" />
                <p>Processing payment</p>
                <small>Please keep this open — do not refresh.</small>
              </div>
            ) : (
            <label className="pin-field">
              <span>Enter your PIN</span>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                type="password"
                maxLength={6}
                autoFocus
              />
            </label>
            )}
            {!busy && <div className="pin-dots" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={pin.length > i ? 'on' : ''} />)}
            </div>}

            {err && <p className="login-error">{err}</p>}

            <div className="pin-actions" hidden={busy}>
              <button type="button" onClick={() => { setConfirm(null); setPin(''); setErr('') }}>Cancel</button>
              <button type="button" className="primary" onClick={pay} disabled={busy}>{busy ? 'Sending…' : 'Confirm'}</button>
            </div>
          </div>
        </div>
      )}

      {receiptTx && receiptAcc && (
        <ReceiptSheet payload={{ tx: receiptTx, account: receiptAcc }} onClose={() => setReceiptTx(null)} />
      )}
    </div>
  )
}

function Home({ data, recent, go, openAccount, setDetail }) {
  const w = data.settings?.widgets ?? {}
  const total = data.accounts.reduce((n, a) => n + (a.currency === 'GBP' ? a.balance_pence : 0), 0)

  return (
    <div className="db-body">
      <p className="db-greet">Good afternoon, {data.profile?.short_name || data.profile?.full_name}</p>

      {data.profile?.locked && (
        <button className="db-locked-bar" onClick={() => pick('payments')}>
          <span className="lock-ic-sm" aria-hidden="true">&#128274;</span>
          Account locked — verification required. Tap for details.
        </button>
      )}

      {w.total !== false && (
        <section className="db-total">
          <span className="db-total-label">Total balance</span>
          <p className="db-total-fig">{format(total)}</p>
          <p className="db-total-meta">Across {data.accounts.length} accounts</p>
        </section>
      )}

      {w.quick !== false && (
        <div className="db-quick">
          {[['Pay', 'payments'], ['Transfer', 'payments'], ['Statements', 'services'], ['Messages', 'contact']].map(([l, v]) => (
            <button key={l} onClick={() => go(v)}>
              <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
              <span>{l}</span>
            </button>
          ))}
        </div>
      )}

      {w.accounts !== false && (
        <>
          <h2 className="db-label">Your accounts</h2>
          <div className="db-accounts">
            {data.accounts.map((a) => (
              <button className="db-account" key={a.id} onClick={() => openAccount(a.id)}>
                <span className="db-account-top"><span className="db-account-type">{a.type}</span><span className="db-account-name">{a.name}</span></span>
                <span className="db-account-fig"><em>{a.currency}</em>{format(a.balance_pence, a.currency)}</span>
                <span className="db-account-meta">{a.sort_code} · ···· {a.account_number?.slice(-4)}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {w.recent !== false && (
        <>
          <h2 className="db-label">Recent activity</h2>
          <ul className="db-list">
            {recent.length === 0 && <li><span>No activity yet</span></li>}
            {recent.map((t) => (
              <li key={t.id}>
                <button className="db-tx" onClick={() => setDetail(t)}>
                  <span>{t.counterparty || 'Transaction'}<small>{new Date(t.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · {t.accounts?.name}</small></span>
                  <b className={t.direction === 'credit' ? 'in' : 'out'}>{t.direction === 'credit' ? '+' : '−'}{format(t.amount_pence)}</b>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {w.banker !== false && (
        <div className="db-banker">
          <p className="db-banker-k">Account Manager</p>
          <p className="db-banker-n">Eleanor Ross</p>
          <p className="db-banker-m">Direct line 0131 285 2020 · usually replies within 2 hours</p>
          <button className="db-banker-b" onClick={() => go('contact')}>Send a message</button>
        </div>
      )}
    </div>
  )
}

function Settings({ data, refresh }) {
  const [profile, setProfile] = useState({ full_name: data.profile?.full_name ?? '', email: data.profile?.email ?? '' })
  const [saved, setSaved] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    await api.updateProfile(profile)
    setSaved(true)
    refresh()
    setTimeout(() => setSaved(false), 2000)
  }

  const notify = data.settings?.notify ?? {}
  const setNotify = (k, v) => api.saveSettings({ notify: { ...notify, [k]: v } }).then(refresh)

  return (
    <div className="db-body">
      <h3 className="st-h">Profile</h3>
      <form className="db-form" onSubmit={save}>
        <label className="f"><span>Name</span><input value={profile.full_name} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} /></label>
        <label className="f"><span>Email</span><input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></label>
        <button className="db-cta">{saved ? 'Saved' : 'Save profile'}</button>
      </form>

      <h3 className="st-h">Security</h3>
      <div className="st-box">
        <div className="st-row"><div><p>User ID</p><small>{data.profile?.user_id}</small></div><span className="st-badge">Fixed</span></div>
        <div className="st-row"><div><p>Daily payment limit</p><small>Per account</small></div><span className="st-badge">{format(data.accounts[0]?.daily_limit_pence ?? 0)}</span></div>
      </div>

      <h3 className="st-h">Notifications</h3>
      <div className="st-box">
        <Toggle label="Payment received" value={notify.received ?? false} onChange={(v) => setNotify('received', v)} />
        <Toggle label="Card used abroad" value={notify.abroad ?? false} onChange={(v) => setNotify('abroad', v)} />
        <Toggle label="Low balance alerts" value={notify.low ?? false} onChange={(v) => setNotify('low', v)} />
        <Toggle label="Product news" value={notify.news ?? false} onChange={(v) => setNotify('news', v)} />
      </div>

      <h3 className="st-h">Statements</h3>
      <div className="st-box">
        <Toggle label="Paperless statements" hint="Downloadable for 7 years" value={data.settings?.paperless ?? false} onChange={(v) => api.saveSettings({ paperless: v }).then(refresh)} />
      </div>

      <h3 className="st-h">Trusted devices</h3>
      <ul className="db-list">
        {data.devices.length === 0 && <li><span>No devices recorded</span></li>}
        {data.devices.map((d) => <li key={d.id}><span>{d.label}<small>{d.location}</small></span><b>{d.current ? 'Current' : 'Remove'}</b></li>)}
      </ul>
    </div>
  )
}

function Contact() {
  const [f, setF] = useState({ subject: '', body: '' })
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  async function submit(e) {
    e.preventDefault()
    try {
      await api.sendMessage(f.subject, f.body)
      setSent(true)
      setF({ subject: '', body: '' })
    } catch (e2) { setErr(e2.message) }
  }

  return (
    <div className="db-body">
      <div className="db-banker">
        <p className="db-banker-k">Your private account manager</p>
        <p className="db-banker-n">Eleanor Ross</p>
        <p className="db-banker-m">0131 285 2020 · eleanor.ross@hampdenbank.com</p>
        <p className="db-banker-m">20/21 Charlotte Square, Edinburgh EH2 4DF</p>
      </div>
      <h2 className="db-label"> message</h2>
      <form className="db-form" onSubmit={submit}>
        <label className="f"><span>Subject</span><input value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} required /></label>
        <label className="f"><span>Message</span><textarea rows="4" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} required /></label>
        {err && <p className="login-error">{err}</p>}
        <button className="db-cta">{sent ? 'Message sent' : 'Send securely'}</button>
      </form>
      <h2 className="db-label">24-hour lines</h2>
      <ul className="db-list">
        <li><span>Card help centre<small>Lost or stolen card</small></span><b>0345 601 1107</b></li>
        <li><span>Fraud team<small>Report suspicious activity</small></span><b>0345 601 1108</b></li>
      </ul>
    </div>
  )
}

function EditDash({ data, refresh }) {
  const w = data.settings?.widgets ?? {}
  const set = (k, v) => api.saveWidgets({ ...w, [k]: v }).then(refresh)
  return (
    <div className="db-body">
      <p className="db-note">Choose what appears on your home screen.</p>
      <div className="st-box">
        <Toggle label="Total balance" value={w.total !== false} onChange={(v) => set('total', v)} />
        <Toggle label="Quick actions" value={w.quick !== false} onChange={(v) => set('quick', v)} />
        <Toggle label="Accounts" value={w.accounts !== false} onChange={(v) => set('accounts', v)} />
        <Toggle label="Recent activity" value={w.recent !== false} onChange={(v) => set('recent', v)} />
        <Toggle label="Your banker" value={w.banker !== false} onChange={(v) => set('banker', v)} />
      </div>
    </div>
  )
}

function Locked({ profile, onContact }) {
  return (
    <div className="db-body">
      <div className="lock-card">
        <span className="lock-ic" aria-hidden="true">&#128274;</span>
        <h2>Account locked</h2>
        <p className="lock-ref">Reference LOCK-{profile.id.slice(0, 8).toUpperCase()}</p>
        <p className="lock-reason">{profile.lock_reason}</p>
        <h3>What happens next</h3>
        <ol>
          <li>Payments and transfers are paused. Balances and statements stay visible.</li>
          <li>Attend the branch where your account was opened, with photo ID and proof of address.</li>
          <li>Complete a face-to-face verification and resubmit your documents.</li>
          <li>Your banker re-enables payments once verification clears, usually within 1–2 working days.</li>
        </ol>
        <button className="db-cta" onClick={onContact}>Message your banker</button>
        <p className="lock-foot">24-hour line 0131 285 2020 &middot; quote the reference above.</p>
      </div>
    </div>
  )
}

function Statements({ account, onOpen }) {
  const [tx, setTx] = useState(null)

  useEffect(() => { if (account) api.transactions(account.id).then(setTx) }, [account])

  if (!account) return <div className="db-body"><Skel /></div>
  if (!tx) return <div className="db-body"><Skel /></div>

  const groups = {}
  for (const t of tx) {
    const d = new Date(t.created_at)
    const key = d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    ;(groups[key] ||= []).push(t)
  }

  const months = Object.entries(groups)

  if (!months.length) return <div className="db-body"><p className="db-note">No statements yet.</p></div>

  return (
    <div className="db-body">
      <p className="db-note">Monthly statements for {account.name}. Kept for 7 years.</p>
      <ul className="db-list">
        {months.map(([month, rows]) => (
          <li key={month}>
            <button className="db-tx" onClick={() => onOpen(month, rows)}>
              <span>{month}<small>{rows.length} transactions</small></span>
              <b>View</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const SERVICES = {
  cards: {
    title: 'Cards',
    intro: 'Manage the cards linked to your accounts. Freezing a card stops new authorisations immediately — standing orders and direct debits are unaffected.',
    blocks: [
      ['Freeze and unfreeze', 'A frozen card is declined at the terminal. Unfreeze it whenever you are ready; there is no reissue fee.'],
      ['View your PIN', 'Your PIN is shown in the app once you confirm the three-digit security code from the back of the card.'],
      ['Report lost or stolen', 'Freeze the card first, then message your banker. Replacements are dispatched same-day by recorded delivery.'],
      ['Travelling abroad', 'Add a travel window so overseas transactions are not flagged. Limits can be raised for the period.'],
    ],
    cta: 'Order a replacement card',
    foot: 'Card help centre, 24 hours: 0345 601 1107',
  },
  wallets: {
    title: 'Apple Pay & Google Pay',
    intro: 'Add your Hampden Bank Debit or Charge Card to your phone and pay with Face ID, fingerprint or device passcode.',
    blocks: [
      ['Add to Apple Pay', 'Open Wallet, tap +, choose Debit or Credit Card, then scan the card. The first transaction may ask for a call to activate.'],
      ['Add to Google Pay', 'Open Google Wallet, tap Add to Wallet, then Payment card, and follow the prompts.'],
      ['Limits', 'Device payments carry the same limit as the physical card. Above £100 the terminal will ask for your PIN.'],
      ['If your phone is lost', 'Freeze the digital card in the Cards section. The physical card keeps working.'],
    ],
    cta: 'Message your banker about wallets',
    foot: 'Digital wallet support: 0345 601 1107',
  },
  international: {
    title: 'International payments',
    intro: 'Send sterling or foreign currency to an account overseas. Payments are sent by SWIFT and priced at the rate quoted at the point of instruction.',
    blocks: [
      ['What you need', 'The beneficiary name, IBAN or account number, BIC, and the destination country.'],
      ['Cut-off', 'Instructions received before 14:00 on a business day are sent that day. Later instructions go the next business day.'],
      ['Charges', 'A £20 cable fee applies to outbound SWIFT payments. Correspondent bank charges may be deducted in transit.'],
      ['Tracking', 'A SWIFT reference is issued when the payment leaves us. Quote it if you need to trace the funds.'],
    ],
    cta: 'Start an international payment',
    foot: 'International desk, 09:00–17:00: 0131 285 2020',
  },
  cheque: {
    title: 'Cheque deposit',
    intro: 'Cheques can be posted or lodged at any branch. Do not send cash by post.',
    blocks: [
      ['By post', 'Endorse the back, complete a paying-in slip, and send by recorded delivery to 20/21 Charlotte Square, Edinburgh EH2 4DF.'],
      ['At a branch', 'Hand the cheque and slip to reception. A stamped receipt is issued on the spot.'],
      ['Clearing', 'Cheques clear on the second business day after deposit. The funds appear as pending until then.'],
      ['If a cheque bounces', 'We will write to you and a returned cheque fee applies. The cheque is returned to the drawer.'],
    ],
    cta: 'Request paying-in slips',
    foot: 'Branch reception: 0131 285 2020',
  },
  fx: {
    title: 'Exchange rate calculator',
    intro: 'Indicative rates for information only. The rate applied is the one quoted when you confirm the payment.',
    blocks: [
      ['How pricing works', 'Rates include our margin. Larger amounts can be priced by the dealing desk.'],
      ['Settlement', 'Foreign currency must be in the account before the payment is sent.'],
    ],
    fx: true,
    cta: 'Ask for a firm quote',
    foot: 'Dealing desk, 09:00–16:30: 0131 285 2020',
  },
  openbanking: {
    title: 'Open banking',
    intro: 'Share your account information with regulated third parties, or let them initiate payments on your behalf.',
    blocks: [
      ['Who can connect', 'Only providers registered with the FCA appear in the consent screen. You can revoke access at any time.'],
      ['What is shared', 'Balances, transactions and account details — never your password or PIN.'],
      ['Consent length', 'Consents last 90 days unless renewed. Re-authentication is required after that.'],
      ['Revoking access', 'Remove a provider here and the connection is cut within minutes.'],
    ],
    cta: 'Message your banker about open banking',
    foot: 'Regulated by the FCA. TPP register on request.',
  },
  bereavement: {
    title: 'Bereavement support',
    intro: 'We are sorry for your loss. Tell us once and we will handle the rest between our teams, so you deal with one person.',
    blocks: [
      ['Let us know', 'Message your banker or call the bereavement line. Have the account number and a copy of the death certificate to hand.'],
      ['What happens to the account', 'The account is frozen to new payments. Direct debits and standing orders continue until you tell us otherwise.'],
      ['Joint accounts', 'The surviving holder keeps full access. The account simply moves into their sole name.'],
      ['Sole accounts and probate', 'Funds are released to the executor on production of confirmation. Below the small-estate threshold we can release without probate.'],
      ['Tax', 'We report interest to HMRC and can issue a statement of balances for the estate.'],
    ],
    cta: 'Message the bereavement team',
    foot: 'Bereavement line, 09:00–17:00: 0131 285 2021',
  },
}

const RATES = { USD: 1.27, EUR: 1.17, CHF: 1.12, AUD: 1.93, CAD: 1.73 }

function Fx() {
  const [amount, setAmount] = useState('1000')
  const [ccy, setCcy] = useState('USD')
  const out = (Number(amount.replace(/[^0-9.]/g, '')) * (RATES[ccy] || 1)).toFixed(2)
  return (
    <div className="svc-fx">
      <div className="svc-fx-row">
        <label className="f"><span>Amount in GBP</span><input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
        <div className="f"><span>Currency</span>
          <Select value={ccy} onChange={setCcy} options={Object.keys(RATES).map((k) => ({ value: k, label: k }))} />
        </div>
      </div>
      <p className="svc-fx-out">{Number(out).toLocaleString('en-GB', { minimumFractionDigits: 2 })} {ccy}</p>
      <p className="svc-fx-note">Indicative only · 1 GBP = {RATES[ccy]} {ccy}</p>
    </div>
  )
}

function Service({ slug, onContact }) {
  const c = SERVICES[slug]
  if (!c) return <div className="db-body"><p className="db-note">Choose a service.</p></div>
  return (
    <div className="db-body">
      <h2 className="db-sub">{c.title}</h2>
      <p className="svc-intro">{c.intro}</p>
      {c.fx && <Fx />}
      {c.blocks.map(([h, body]) => (
        <div className="svc-block" key={h}>
          <h3>{h}</h3>
          <p>{body}</p>
        </div>
      ))}
      <button className="db-cta" onClick={onContact}>{c.cta}</button>
      <p className="svc-foot">{c.foot}</p>
    </div>
  )
}

function Menu({ onPick, onClose, onLogout, name }) {
  const rows = [['Dashboard', 'home'], ['Edit dashboard', 'edit'], ['Accounts', 'accounts'], ['Payments', 'payments'], ['Services', 'services']]
  return (
    <div className="db-menu-wrap">
      <div className="db-menu">
        <div className="db-menu-head">
          <span className="db-menu-icon"><Gauge /></span>
          <span className="db-menu-title">Dashboard</span>
          <button className="db-menu-close" aria-label="Close" onClick={onClose}>&#10005;</button>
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
          <span><small>Logged in as {name}</small>Logout</span>
        </button>
      </div>
      <button className="db-scrim" aria-label="Close" onClick={onClose} />
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [recent, setRecent] = useState([])
  const [payeeList, setPayeeList] = useState([])
  const [view, setView] = useState('home')
  const [menu, setMenu] = useState(false)
  const [logout, setLogout] = useState(false)
  const [accId, setAccId] = useState(null)
  const [fatal, setFatal] = useState('')
  const [detail, setDetail] = useState(null)
  const [pending, setPending] = useState(null)
  const [stmt, setStmt] = useState(null)
  const [service, setService] = useState(null)

  const load = useCallback(async () => {
    try {
      const d = await api.bootstrap()
      setData(d)
      setRecent(await api.recent())
      setPayeeList(await api.payees())
    } catch (e) {
      setFatal(e.message)
    }
  }, [])

  useEffect(() => {
    load()
    const ch = supabase
      .channel('tx')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transactions' }, () => load())
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [load])

  const titles = useMemo(() => ({ service: SERVICES[service]?.title ?? 'Services', statements: 'Statements', home: 'Dashboard', edit: 'Edit dashboard', accounts: 'Accounts', payments: 'Payments', services: 'Services', contact: 'Contact', settings: 'Settings' }), [service])

  if (fatal) return <main className="db"><div className="db-body"><p className="login-error">{fatal}</p></div></main>
  if (!data) return <main className="db"><div className="db-body"><Skel /><Skel /></div></main>

  const pick = (v) => {
    if (v === view && !accId) { setMenu(false); return }
    setMenu(false)
    setPending(v)
    setAccId(null)
    setTimeout(() => { setView(v); setPending(null) }, 1100)
  }

  if (accId) {
    return (
      <main className="acc">
        <Splash />
        <AccountDetail id={accId} go={(v) => { setAccId(null); setView(v) }} />
      </main>
    )
  }

  return (
    <main className="db">
      <Splash />
      <header className="db-top">
        {view !== 'home' && (
         <button className="db-back" aria-label="Back" onClick={() => setView('home')}>
            <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" /></svg>
          </button>
        )}
        <span className="db-top-icon"><Gauge /></span>
        <h1>{titles[view]}</h1>
        <button className="db-burger" aria-label="Menu" onClick={() => setMenu(true)}><span /><span /><span /></button>
      </header>

      {pending && <div className="db-body"><div className="db-loadbar" /><Skel /><Skel /><Skel /></div>}

      {!pending && view === 'home' && <Home data={data} recent={recent} go={pick} openAccount={setAccId} setDetail={setDetail} />}
      {!pending && view === 'payments' && (data.profile?.locked ? <Locked profile={data.profile} onContact={() => pick('contact')} /> : <Payments accounts={data.accounts} payeeList={payeeList} onDone={load} />)}
      {!pending && view === 'accounts' && (
        <div className="db-body">
          {data.accounts.map((a) => (
            <button className="db-account" key={a.id} onClick={() => setAccId(a.id)}>
              <span className="db-account-top"><span className="db-account-type">{a.type}</span><span className="db-account-name">{a.name}</span></span>
              <span className="db-account-fig"><em>{a.currency}</em>{format(a.balance_pence, a.currency)}</span>
              <span className="db-account-meta">{a.sort_code} · {a.account_number}</span>
            </button>
          ))}
        </div>
      )}
      {!pending && view === 'services' && (
        <div className="db-body">
          {service ? (
            <>
              <button className="db-inline-back" onClick={() => setService(null)}>&larr; All services</button>
              <Service slug={service} onContact={() => pick('contact')} />
            </>
          ) : (
            <div className="db-tiles">
              <button onClick={() => pick('statements')}>Statements &amp; documents</button>
              {[['cards', 'Cards'], ['wallets', 'Apple Pay & Google Pay'], ['international', 'International payments'],
                ['cheque', 'Cheque deposit'], ['fx', 'Exchange rate calculator'], ['openbanking', 'Open banking'],
                ['bereavement', 'Bereavement support']].map(([slug, label]) => (
                <button key={slug} onClick={() => setService(slug)}>{label}</button>
              ))}
            </div>
          )}
        </div>
      )}
      {!pending && view === 'contact' && <Contact />}
      {!pending && view === 'settings' && <Settings data={data} refresh={load} />}
      {!pending && view === 'edit' && <EditDash data={data} refresh={load} />}

      {stmt && <StatementSheet payload={stmt} onClose={() => setStmt(null)} />}
      {detail && <TxSheet tx={detail} onClose={() => setDetail(null)} />}

      {!pending && view === 'service' && (
        <Service slug={service} onContact={() => pick('contact')} />
      )}

      {view === 'statements' && (
        <Statements
          account={data.accounts[0]}
          onOpen={(month, rows) => {
            const ordered = [...rows].reverse()
            const opening = ordered[0]?.running_balance_pence ?? 0
            const closing = ordered[ordered.length - 1]?.running_balance_pence ?? opening
            setStmt({
              month,
              account: data.accounts[0],
              opening,
              closing,
              rows: ordered.map((t) => ({
                date: new Date(t.created_at).toLocaleDateString('en-GB'),
                counterparty: t.counterparty,
                reference: t.reference,
                amount: t.amount_pence,
                direction: t.direction,
                balance: t.running_balance_pence ?? 0,
              })),
            })
          }}
        />
      )}

      {menu && <Menu name={data.profile?.user_id} onPick={pick} onClose={() => setMenu(false)} onLogout={() => { setMenu(false); setLogout(true) }} />}

      {logout && (
        <div className="db-modal-wrap">
          <div className="db-modal" role="dialog" aria-modal="true">
            <h2>Log out?</h2>
            <p>You'll need your User ID and password to sign back in.</p>
            <div className="db-modal-b">
              <button onClick={() => setLogout(false)}>Cancel</button>
              <button className="primary" onClick={async () => { await api.signOut(); window.location.assign('/login') }}>Log out</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
