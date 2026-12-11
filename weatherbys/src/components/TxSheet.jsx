import { useEffect, useState } from 'react'
import * as api from '../lib/api'
import { format } from '../lib/money'
import ReceiptSheet from './ReceiptSheet'

export default function TxSheet({ tx, onClose }) {
  const [account, setAccount] = useState(null)
  const [receipt, setReceipt] = useState(false)

  useEffect(() => { api.account(tx.account_id).then(setAccount) }, [tx.account_id])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const when = new Date(tx.created_at)

  const rows = [
    ['Amount', `${tx.direction === 'debit' ? '−' : '+'}${format(tx.amount_pence, account?.currency)}`],
    ['Status', tx.status === 'pending' ? 'Pending' : 'Completed'],
    ['Date', when.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
    ['Time', when.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })],
    ['Account', account ? `${account.name} · ${account.sort_code} · ···· ${account.account_number?.slice(-4)}` : '—'],
    ['Reference', tx.reference || '—'],
    ['Counterparty', tx.counterparty || '—'],
    ['Running balance', tx.running_balance_pence != null ? format(tx.running_balance_pence, account?.currency) : '—'],
    ['Transaction ID', tx.id.slice(0, 8).toUpperCase()],
  ]

  return (
    <>
      <div className="rs-wrap" role="dialog" aria-modal="true" aria-label="Transaction" onClick={onClose}>
        <div className="rs-panel" onClick={(e) => e.stopPropagation()}>
          <div className="rs-head">
            <h2>{tx.counterparty || 'Transaction'}</h2>
            <button aria-label="Close" onClick={onClose}>&#10005;</button>
          </div>
          <div className="tx-body">
            <p className="tx-amt">{tx.direction === 'debit' ? '−' : '+'}{format(tx.amount_pence, account?.currency)}</p>
            <dl className="tx-rows">
              {rows.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="rs-actions">
            <button onClick={onClose}>Done</button>
            <button className="primary" onClick={() => setReceipt(true)} disabled={!account}>Receipt</button>
          </div>
        </div>
      </div>

      {receipt && account && <ReceiptSheet payload={{ tx, account }} onClose={() => setReceipt(false)} />}
    </>
  )
}
