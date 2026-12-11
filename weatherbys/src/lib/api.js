import { supabase } from './supabase'

export async function signIn(userId, password) {
  const { data: email, error } = await supabase.rpc('resolve_user_id', { p_user_id: userId })
  if (error) throw new Error('Could not reach the sign-in service')
  if (!email) throw new Error('Unknown User ID')
  const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
  if (authError) throw new Error('User ID or password is incorrect')
}

export const signOut = () => supabase.auth.signOut()

export async function session() {
  const { data } = await supabase.auth.getSession()
  return data.session
}

export async function bootstrap() {
  await supabase.rpc('process_due_orders')
  const [profile, accounts, settings, devices] = await Promise.all([
    supabase.from('profiles').select('*').single(),
    supabase.from('accounts').select('*').order('created_at'),
    supabase.from('settings').select('*').single(),
    supabase.from('devices').select('*').order('last_seen', { ascending: false }),
  ])
  return {
    profile: profile.data,
    accounts: accounts.data ?? [],
    settings: settings.data,
    devices: devices.data ?? [],
  }
}

export async function account(id) {
  const { data } = await supabase.from('accounts').select('*').eq('id', id).single()
  return data
}

export async function transactions(accountId) {
  const { data } = await supabase
    .from('transactions').select('*')
    .eq('account_id', accountId)
    .order('created_at', { ascending: false }).limit(80)
  return data ?? []
}

export async function recent() {
  const { data } = await supabase
    .from('transactions').select('*, accounts(name)')
    .order('created_at', { ascending: false }).limit(8)
  return data ?? []
}

export async function payees() {
  const { data } = await supabase.from('payees').select('*').order('name')
  return data ?? []
}

export const transfer = (from, to, pence, pin, reference, idem) =>
  supabase.rpc('create_transfer', { p_from: from, p_to: to, p_amount: pence, p_pin: pin, p_reference: reference, p_idem: idem })

export const payPayee = (from, payee, pence, pin, reference, idem) =>
  supabase.rpc('pay_payee', { p_from: from, p_payee: payee, p_amount: pence, p_pin: pin, p_reference: reference, p_idem: idem })

export async function addPayee(name, sort, number) {
  const { error } = await supabase.from('payees').insert({ name, sort_code: sort, account_number: number })
  if (error) throw new Error(error.message)
}

export async function saveWidgets(widgets) {
  const { data } = await supabase.from('settings').update({ widgets }).select().single()
  return data
}

export async function saveSettings(patch) {
  const { error } = await supabase.from('settings').update(patch).eq('owner', (await supabase.auth.getUser()).data.user.id)
  if (error) throw new Error(error.message)
}

export async function updateProfile(patch) {
  const { error } = await supabase.from('profiles').update(patch).eq('id', (await supabase.auth.getUser()).data.user.id)
  if (error) throw new Error(error.message)
}

export async function sendMessage(subject, body) {
  const { error } = await supabase.from('messages').insert({ subject, body })
  if (error) throw new Error(error.message)
}

export const payExternal = (from, p, pence, pin, reference, idem) =>
  supabase.rpc('pay_external', {
    p_from: from, p_name: p.name, p_sort: p.sort, p_number: p.number,
    p_iban: p.iban || null, p_bic: p.bic || null, p_country: p.country || null,
    p_amount: pence, p_pin: pin, p_reference: reference, p_idem: idem,
  })

export async function transaction(id) {
  const { data } = await supabase.from('transactions').select('*').eq('id', id).single()
  return data
}
