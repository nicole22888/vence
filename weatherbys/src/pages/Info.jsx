import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { PAGES } from '../content/pages'
import { useMeta } from '../lib/meta'
import { useState } from 'react'
import Select from '../components/Select'

const CURRENCIES = [
  ['CZK', 'Czech Korunas – Czech Republic', 29.1],
  ['DKK', 'Danish Kroner – Denmark', 8.72],
  ['EUR', 'Euros – Eurozone', 1.17],
  ['HUF', 'Hungarian Forint – Hungary', 462],
  ['ISK', 'Icelandic Kronur – Iceland', 175],
  ['NOK', 'Norwegian Kroner – Norway', 13.6],
  ['PLN', 'Polish Zlotych – Poland', 5.05],
  ['RON', 'Romanian Lei – Romania', 5.82],
  ['SEK', 'Swedish Kronor – Sweden', 13.3],
  ['CHF', 'Swiss Franc – Liechtenstein', 1.12],
  ['USD', 'US Dollar – United States', 1.27],
]

function RateCalc() {
  const [date, setDate] = useState('')
  const [ccy, setCcy] = useState('')
  const [amount, setAmount] = useState('')
  const [result, setResult] = useState(null)
  const [errors, setErrors] = useState({})

  function calculate(e) {
    e.preventDefault()
    const next = {}
    if (!date) next.date = 'Please enter a valid transaction date'
    if (!ccy) next.ccy = 'Please choose a transaction currency'
    const num = Number(amount.replace(/[^0-9.]/g, ''))
    if (!num || num < 1) next.amount = 'Please input a transaction amount above £1.00'
    setErrors(next)
    if (Object.keys(next).length) { setResult(null); return }

    const rate = CURRENCIES.find((c) => c[0] === ccy)?.[2] ?? 1
    setResult({ ccy, gbp: (num / rate).toFixed(2), rate, date })
  }

  function clear() {
    setDate(''); setCcy(''); setAmount(''); setResult(null); setErrors({})
  }

  return (
    <>
      <h2 className="calc-h">Currency Conversion Calculator</h2>

      <p className="calc-lead">View our exchange rates and how they compare to the latest European Central Bank rates.</p>

      <p className="calc-copy">When you use your card to make a payment or withdraw cash in a foreign currency*, we convert it into GBP. We do this using the exchange rate set by MasterCard®; the exchange rate changes every day.</p>

      <p className="calc-copy">*The retailer will handle the conversion and may charge you a fee for doing so.</p>

      <form className="calc-form" onSubmit={calculate}>
        <label className="calc-f">
          <span>Transaction date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          {errors.date && <small>{errors.date}</small>}
        </label>

        <div className="calc-f">
          <span>Currency</span>
          <Select value={ccy} onChange={setCcy} placeholder="Please select a currency"
            options={CURRENCIES.map(([code, label]) => ({ value: code, label }))} />
          {errors.ccy && <small>{errors.ccy}</small>}
        </div>

        <label className="calc-f">
          <span>Transaction amount</span>
          <input inputMode="decimal" placeholder="0,00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          {errors.amount && <small>{errors.amount}</small>}
        </label>

        <div className="calc-actions">
          <button type="submit" className="calc-go">
            Calculate
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" /></svg>
          </button>
          <button type="button" className="calc-clear" onClick={clear}>
            Clear
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M7 7l10 10M17 7L7 17" /></svg>
          </button>
        </div>
      </form>

      {result && (
        <div className="calc-out">
          <p className="calc-out-k">Converted to GBP</p>
          <p className="calc-out-v">£{result.gbp}</p>
          <p className="calc-out-n">1 GBP = {result.rate} {result.ccy} · indicative rate for {new Date(result.date).toLocaleDateString('en-GB')}</p>
        </div>
      )}
    </>
  )
}

export default function Info({ slug }) {
  const page = PAGES[slug]
  useMeta(page?.title, page?.intro)

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ block: 'start' })
    }
  }, [slug])

  if (!page) return null

  return (
    <>
      <Header />

      <main>
        <section className="page-head">
          <div className="container">
            <h1>{page.title}</h1>
          </div>
        </section>

        <nav className="breadcrumb-container" aria-label="Breadcrumbs">
          <div className="container">
            <ol className="breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="active" aria-current="page">{page.title}</li>
            </ol>
          </div>
        </nav>

        <div className="info-body">
          <p className="info-intro">{page.intro}</p>

          {slug === 'exchange-rate-calculator' && <RateCalc />}

          {page.groups?.map((g) => (
            <section key={g.id} id={g.id} className="info-group">
              <h2>{g.h}</h2>
              <ul>
                {g.items.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      <span>{label}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M12 4v10m0 0l-3.5-3.5M12 14l3.5-3.5M5 17v2h14v-2" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {page.blocks?.map(([h, body]) => (
            <section key={h} className="info-block">
              <h2>{h}</h2>
              <p>{body}</p>
            </section>
          ))}

          {page.contacts && (
            <ul className="info-contacts">
              {page.contacts.map(([who, phone, addr]) => (
                <li key={who}>
                  <strong>{who}</strong>
                  <span>{phone}</span>
                  {addr && <small>{addr}</small>}
                </li>
              ))}
            </ul>
          )}

          {page.link && (
            <a className="info-cta" href={page.link[1]} target="_blank" rel="noreferrer">{page.link[0]}</a>
          )}

          <p className="info-legal">Hampden &amp; Co plc, trading as Hampden Bank. Registered in Scotland SC386922. Authorised by the Prudential Regulation Authority and regulated by the FCA and PRA.</p>
        </div>
      </main>

      <Footer />
    </>
  )
}
