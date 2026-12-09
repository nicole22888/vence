export const toPence = (input) => Math.round(Number(String(input).replace(/[^0-9.]/g, '')) * 100)

export const format = (pence, ccy = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: ccy }).format(pence / 100)

export const compact = (pence) => (pence / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
