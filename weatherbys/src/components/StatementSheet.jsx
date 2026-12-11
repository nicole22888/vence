import { useEffect, useState } from 'react'
import { statementFile, statementUrl } from '../lib/statement'

export default function StatementSheet({ payload, onClose }) {
  const [url, setUrl] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => { let live = true; statementUrl(payload).then((u) => live && setUrl(u)); return () => { live = false } }, [payload])

  async function download() {
    setBusy(true)
    const f = await statementFile(payload)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(f); a.download = f.name; a.click()
    URL.revokeObjectURL(a.href); setBusy(false)
  }

  async function share() {
    setBusy(true)
    try {
      const f = await statementFile(payload)
      if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: 'Hampden Bank statement' })
      else await download()
    } catch { /* dismissed */ }
    setBusy(false)
  }

  return (
    <div className="rs-wrap" role="dialog" aria-modal="true" aria-label="Statement">
      <div className="rs-panel">
        <div className="rs-head"><h2>{payload.month}</h2><button aria-label="Close" onClick={onClose}>&#10005;</button></div>
        <div className="rs-scroll">{url ? <img src={url} alt="Statement" /> : <div className="sk" style={{ height: '26rem' }} />}</div>
        <div className="rs-actions">
          <button onClick={download} disabled={busy || !url}>Download</button>
          <button className="primary" onClick={share} disabled={busy || !url}>Share</button>
        </div>
      </div>
    </div>
  )
}
