import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'

const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8')
    .split('\n')
    .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]
    })
)

const url = env.VITE_SUPABASE_URL
const key = env.SUPABASE_SERVICE_ROLE_KEY
const EMAIL = 'stevenson9922@demo.hampdenbnk.com'
const PASSWORD = '143679080'

if (!url || !key) {
  console.error('Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local')
  process.exit(1)
}

const admin = createClient(url, key, { auth: { persistSession: false } })

const { data, error } = await admin.auth.admin.createUser({
  email: EMAIL,
  password: PASSWORD,
  email_confirm: true,
  user_metadata: { full_name: 'Nicholas Stevenson Perez' },
})
if (error) throw error

const id = data.user.id
console.log('created', id)

await admin.from('profiles').upsert({
  id, user_id: 'stevenson9922', email: EMAIL,
  full_name: 'Nicholas Stevenson Perez', short_name: 'Nicholas',
})
await admin.from('settings').upsert({ owner: id })

await admin.from('accounts').insert([
  { owner: id, name: 'Private Current Account', type: 'current', sort_code: '83-91-55', account_number: '12345678', opening_balance_pence: 5738015, balance_pence: 5738015, overdraft_pence: 500000 },
  { owner: id, name: 'Sterling Savings', type: 'savings', sort_code: '83-91-55', account_number: '44120983', opening_balance_pence: 10498010, balance_pence: 10498010 },
])

const { data: accs } = await admin.from('accounts').select('id').eq('owner', id).eq('type', 'current')
if (!accs?.length) throw new Error('account insert failed')

await admin.from('payees').insert([
  { owner: id, name: 'Larry Watson', sort_code: '83-91-55', account_number: '88112233' },
  { owner: id, name: 'Mhairi Campbell', sort_code: '60-12-44', account_number: '40119922' },
])

const current = accs[0].id
await admin.from('transactions').insert([
  { account_id: current, direction: 'credit', amount_pence: 412000, counterparty: 'Hampden & Co', running_balance_pence: 5738015 },
  { account_id: current, direction: 'debit', amount_pence: 12840, counterparty: 'Scottish Power', running_balance_pence: 5326015 },
  { account_id: current, direction: 'credit', amount_pence: 25000, counterparty: 'Larry Watson', running_balance_pence: 5351015 },
  { account_id: current, direction: 'credit', amount_pence: 140000, counterparty: 'Larry Watson', running_balance_pence: 5491015 },
])

console.log('done — sign in with stevenson9922 / 143679080')
