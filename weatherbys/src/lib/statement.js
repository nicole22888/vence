const W = 760
const PAD = 56
const PURPLE = '#443d66'

const money = (p, ccy = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: ccy }).format(p / 100)

const loadImage = (src) => new Promise((res) => {
  const i = new Image()
  i.onload = () => res(i)
  i.onerror = () => res(null)
  i.src = src
})

export async function drawStatement({ account, month, rows, opening, closing }) {
  await document.fonts.ready.catch(() => {})

  const H = 420 + rows.length * 46 + 190
  const canvas = document.createElement('canvas')
  canvas.width = W * 2
  canvas.height = H * 2
  const c = canvas.getContext('2d')
  c.scale(2, 2)
  c.fillStyle = '#fff'
  c.fillRect(0, 0, W, H)

  c.save()
  c.translate(W / 2, H / 2)
  c.rotate(-Math.PI / 7)
  c.fillStyle = 'rgba(68,61,102,0.05)'
  c.font = '700 92px Georgia, serif'
  c.textAlign = 'center'
  c.fillText('HAMPDEN BANK', 0, 0)
  c.restore()

  c.fillStyle = PURPLE
  c.fillRect(0, 0, W, 132)
  const crest = await loadImage('/crest-white.svg')
  if (crest) c.drawImage(crest, PAD, 34, 64, 64)
  c.fillStyle = '#fff'
  c.font = '500 30px Georgia, serif'
  c.textAlign = 'left'
  c.fillText('Hampden Bank', PAD + 82, 68)
  c.fillStyle = 'rgba(255,255,255,.8)'
  c.font = '300 17px Helvetica, Arial, sans-serif'
  c.fillText('20/21 Charlotte Square, Edinburgh EH2 4DF', PAD + 82, 94)

  let y = 196
  c.fillStyle = '#6f6fb8'
  c.font = '500 15px Helvetica, Arial, sans-serif'
  c.fillText('STATEMENT', PAD, y)

  y += 40
  c.fillStyle = '#332f47'
  c.font = '500 40px Georgia, serif'
  c.fillText(month, PAD, y)

  y += 34
  c.fillStyle = '#4b4566'
  c.font = '400 17px Helvetica, Arial, sans-serif'
  c.fillText(`${account.name} · ${account.sort_code} · ${account.account_number}`, PAD, y)

  y += 46
  c.strokeStyle = '#d9d9e3'
  c.beginPath(); c.moveTo(PAD, y); c.lineTo(W - PAD, y); c.stroke()

  y += 26
  c.fillStyle = '#8b86a3'
  c.font = '400 14px Helvetica, Arial, sans-serif'
  c.fillText('Opening balance', PAD, y)
  c.textAlign = 'right'
  c.fillStyle = '#332f47'
  c.font = '400 17px Helvetica, Arial, sans-serif'
  c.fillText(money(opening, account.currency), W - PAD, y)
  c.textAlign = 'left'

  y += 40
  for (const r of rows) {
    c.strokeStyle = '#f1f0f6'
    c.beginPath(); c.moveTo(PAD, y - 24); c.lineTo(W - PAD, y - 24); c.stroke()

    c.fillStyle = '#332f47'
    c.font = '400 17px Helvetica, Arial, sans-serif'
    c.fillText(String(r.counterparty || 'Transaction').slice(0, 40), PAD, y)

    c.fillStyle = '#8b86a3'
    c.font = '400 13px Helvetica, Arial, sans-serif'
    c.fillText(`${r.date} · ${r.reference || 'no reference'}`, PAD, y + 19)

    c.textAlign = 'right'
    c.fillStyle = r.direction === 'debit' ? '#332f47' : '#1c7a4a'
    c.font = '400 17px Helvetica, Arial, sans-serif'
    c.fillText(`${r.direction === 'debit' ? '−' : '+'}${money(r.amount, account.currency)}`, W - PAD, y)

    c.fillStyle = '#8b86a3'
    c.font = '400 13px Helvetica, Arial, sans-serif'
    c.fillText(money(r.balance, account.currency), W - PAD, y + 19)
    c.textAlign = 'left'

    y += 46
  }

  y += 6
  c.strokeStyle = '#d9d9e3'
  c.beginPath(); c.moveTo(PAD, y); c.lineTo(W - PAD, y); c.stroke()

  y += 26
  c.fillStyle = '#8b86a3'
  c.font = '400 14px Helvetica, Arial, sans-serif'
  c.fillText('Closing balance', PAD, y)
  c.textAlign = 'right'
  c.fillStyle = '#332f47'
  c.font = '500 19px Helvetica, Arial, sans-serif'
  c.fillText(money(closing, account.currency), W - PAD, y)
  c.textAlign = 'left'

  y += 52
  c.setLineDash([6, 6])
  c.strokeStyle = '#d9d9e3'
  c.beginPath(); c.moveTo(PAD, y); c.lineTo(W - PAD, y); c.stroke()
  c.setLineDash([])

  c.fillStyle = '#8b86a3'
  c.font = '400 13px Helvetica, Arial, sans-serif'
  c.fillText('Hampden & Co plc, trading as Hampden Bank. Registered in Scotland SC386922.', PAD, y + 34)
  c.fillText('Authorised by the PRA and regulated by the FCA and PRA. Issued monthly.', PAD, y + 56)

  return canvas
}

export async function statementFile(payload) {
  const canvas = await drawStatement(payload)
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'))
  return new File([blob], `hampden-statement-${payload.month.replace(/\s/g, '-')}.png`, { type: 'image/png' })
}

export const statementUrl = async (p) => (await drawStatement(p)).toDataURL('image/png')
