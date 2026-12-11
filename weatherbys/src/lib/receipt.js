const W = 760
const H = 1120
const PAD = 56
const PURPLE = '#443d66'

const loadImage = (src) => new Promise((res) => {
  const img = new Image()
  img.onload = () => res(img)
  img.onerror = () => res(null)
  img.src = src
})

const money = (pence, ccy = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: ccy }).format(pence / 100)

const mask = (n) => (n ? `···· ${String(n).slice(-4)}` : '—')

export async function drawReceipt({ tx, account }) {
  await document.fonts.ready.catch(() => {})

  const canvas = document.createElement('canvas')
  canvas.width = W * 2
  canvas.height = H * 2
  const c = canvas.getContext('2d')
  c.scale(2, 2)

  c.fillStyle = '#ffffff'
  c.fillRect(0, 0, W, H)

  // watermark
  c.save()
  c.translate(W / 2, H / 2)
  c.rotate(-Math.PI / 7)
  c.fillStyle = 'rgba(68,61,102,0.055)'
  c.font = '700 96px Georgia, serif'
  c.textAlign = 'center'
  c.fillText('HAMPDEN BANK', 0, 0)
  c.font = '400 34px Georgia, serif'
  c.fillText('OFFICIAL RECEIPT', 0, 56)
  c.restore()

  // header band
  c.fillStyle = PURPLE
  c.fillRect(0, 0, W, 132)

  const crest = await loadImage('/crest-white.svg')
  if (crest) c.drawImage(crest, PAD, 34, 64, 64)

  c.fillStyle = '#ffffff'
  c.textAlign = 'left'
  c.font = '500 30px Georgia, serif'
  c.fillText('Hampden Bank', PAD + 82, 68)
  c.font = '300 17px Helvetica, Arial, sans-serif'
  c.fillStyle = 'rgba(255,255,255,0.8)'
  c.fillText('20/21 Charlotte Square, Edinburgh EH2 4DF', PAD + 82, 94)

  // title
  let y = 200
  c.fillStyle = '#6f6fb8'
  c.font = '500 15px Helvetica, Arial, sans-serif'
  c.fillText('PAYMENT RECEIPT', PAD, y)

  // amount
  y += 62
  c.fillStyle = '#332f47'
  c.font = '500 62px Georgia, serif'
  c.fillText(money(tx.amount_pence, account.currency), PAD, y)

  // status pill
  y += 34
  const label = tx.status === 'pending' ? 'PENDING' : 'COMPLETED'
  const pillW = c.measureText(label).width + 44
  c.fillStyle = tx.status === 'pending' ? '#8a6d1f' : '#1c7a4a'
  c.beginPath()
  c.roundRect(PAD, y, Math.max(pillW, 130), 34, 17)
  c.fill()
  c.fillStyle = '#fff'
  c.font = '600 13px Helvetica, Arial, sans-serif'
  c.fillText(label, PAD + 22, y + 22)

  // rows
  y += 86
  const rows = [
    ['To', tx.counterparty || '—'],
    ['From', `${account.name} · ${mask(account.account_number)}`],
    ['Sort code', account.sort_code || '—'],
    ['Date', new Date(tx.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
    ['Time', new Date(tx.created_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })],
    ['Reference', tx.reference || '—'],
    ['Receipt ID', tx.id.slice(0, 8).toUpperCase()],
  ]

  for (const [k, v] of rows) {
    c.strokeStyle = '#eceaf2'
    c.beginPath()
    c.moveTo(PAD, y - 30)
    c.lineTo(W - PAD, y - 30)
    c.stroke()

    c.fillStyle = '#8b86a3'
    c.font = '400 15px Helvetica, Arial, sans-serif'
    c.fillText(k, PAD, y)
    c.fillStyle = '#332f47'
    c.font = '400 19px Helvetica, Arial, sans-serif'
    c.textAlign = 'right'
    c.fillText(String(v).slice(0, 46), W - PAD, y)
    c.textAlign = 'left'
    y += 58
  }

  // footer
  c.strokeStyle = '#d9d9e3'
  c.setLineDash([6, 6])
  c.beginPath()
  c.moveTo(PAD, y + 6)
  c.lineTo(W - PAD, y + 6)
  c.stroke()
  c.setLineDash([])

  c.fillStyle = '#8b86a3'
  c.font = '400 14px Helvetica, Arial, sans-serif'
  c.fillText('Hampden & Co plc, trading as Hampden Bank. Registered in Scotland SC386922.', PAD, y + 48)
  c.fillText('Authorised by the Prudential Regulation Authority and regulated by the FCA and PRA.', PAD, y + 72)
  c.fillText('This receipt is a record of instruction and is not a statement.', PAD, y + 96)

  return canvas
}

export async function receiptFile(payload) {
  const canvas = await drawReceipt(payload)
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'))
  const stamp = new Date(payload.tx.created_at).toISOString().slice(0, 10)
  return new File([blob], `hampden-receipt-${stamp}.png`, { type: 'image/png' })
}

export const receiptUrl = async (payload) => (await drawReceipt(payload)).toDataURL('image/png')
