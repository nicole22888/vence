import { useEffect, useState } from 'react'
import { receiptFile, receiptUrl } from '../lib/receipt'

export default function ReceiptSheet({ payload, onClose }) {
  const [url, setUrl] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let live = true
    receiptUrl(payload).then((u) => live && setUrl(u))
    return () => { live = false }
  }, [payload])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  async function download() {
    setBusy(true)
    const file = await receiptFile(payload)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = file.name
    a.click()
    URL.revokeObjectURL(a.href)
    setBusy(false)
  }

  async function share() {
    setBusy(true)
    try {
      const file = await receiptFile(payload)
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Hampden Bank receipt' })
      } else {
        await download()
      }
    } catch { /* dismissed */ }
    setBusy(false)
  }

  return (
    <div className="rs-wrap" role="dialog" aria-modal="true" aria-label="Receipt">
      <div className="rs-panel">
        <div className="rs-head">
          <h2>Receipt</h2>
          <button aria-label="Close" onClick={onClose}>&#10005;</button>
        </div>
        <div className="rs-scroll">
          {url ? <img src={url} alt="Payment receipt" /> : <div className="sk" style={{ height: '24rem' }} />}
        </div>
        <div className="rs-actions">
          <button onClick={download} disabled={busy || !url}>Download</button>
          <button className="primary" onClick={share} disabled={busy || !url}>Share</button>
        </div>
      </div>
    </div>
  )
}
