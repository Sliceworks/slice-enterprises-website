export type Status = 'active' | 'pending' | 'completed' | 'released'
export interface Goal { id: string; name: string; target: number; balance: number; status: Status; created: number; due?: number }
export interface Activity { id: string; goalId: string; name: string; type: string; amount: number; time: number }
export interface State { version: 1; wallet: number; total: number; goals: Goal[]; events: Activity[]; noticeMinutes: number; offset: number }
export const money = (kobo: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(kobo / 100)
export function amount(text: string): number {
  if (!/^\d+(\.\d{1,2})?$/.test(text.trim())) throw Error('Enter a positive amount with at most two decimal places.')
  const value = Math.round(Number(text) * 100)
  if (!Number.isSafeInteger(value) || value <= 0 || value > 100000000000) throw Error('Enter an amount between ₦0.01 and ₦1 billion.')
  return value
}
export function seed(now = Date.now()): State {
  let s: State = { version: 1, wallet: 200000000, total: 200000000, goals: [], events: [], noticeMinutes: 2, offset: 0 }
  for (const [id, name, target, deposit] of [['new','New idea',100000,0],['active','New laptop',500000,250000],['near','Weekend getaway',50000,49999],['completed','Learning fund',75000,75000],['pending','Home studio',200000,60000],['released','Fresh start',100000,20000]] as const) {
    s = transact(s, { type: 'create', id, name, value: target * 100 }, now)
    if (deposit) s = transact(s, { type: 'deposit', id, value: deposit * 100 }, now)
    if (id === 'pending' || id === 'released') s = transact(s, { type: 'request', id }, now)
    if (id === 'released') { s.goals.find(g => g.id === id)!.due = now; s = transact(s, { type: 'settle' }, now) }
  }
  return s
}
export type Action = { type: 'create'; id: string; name: string; value: number } | { type: 'deposit'; id: string; value: number } | { type: 'request'; id: string } | { type: 'settle' } | { type: 'notice'; value: number } | { type: 'advance'; value: number }
export function transact(previous: State, action: Action, realNow = Date.now()): State {
  const s = structuredClone(previous)
  const now = realNow + s.offset
  const event = (g: Goal, type: string, value: number) => s.events.unshift({ id: `GJ-${s.events.length + 1}`, goalId: g.id, name: g.name, type, amount: value, time: now })
  for (const g of s.goals) if (g.status === 'pending' && g.due! <= now) { s.wallet += g.balance; event(g, 'Early release completed', g.balance); g.balance = 0; g.status = 'released' }
  if (action.type === 'notice') { if (!Number.isInteger(action.value) || action.value < 1 || action.value > 10080) throw Error('Choose 1–10,080 demo minutes.'); s.noticeMinutes = action.value }
  if (action.type === 'advance') { if (!Number.isSafeInteger(action.value) || action.value < 0 || action.value > 604800000) throw Error('Invalid clock advance.'); s.offset += action.value; return transact(s, { type: 'settle' }, realNow) }
  if (action.type === 'create') {
    if (!action.name.trim() || action.name.trim().length > 80) throw Error('Use a goal name of 1–80 characters.')
    if (s.goals.some(g => g.id === action.id)) throw Error('This goal already exists.')
    if (!Number.isSafeInteger(action.value) || action.value <= 0 || action.value > 100000000000) throw Error('Invalid target.')
    const g: Goal = { id: action.id, name: action.name.trim(), target: action.value, balance: 0, status: 'active', created: now }
    s.goals.unshift(g); event(g, 'Goal created', 0)
  }
  if (action.type === 'deposit' || action.type === 'request') {
    const g = s.goals.find(g => g.id === action.id)
    if (!g || g.status !== 'active') throw Error('This goal is no longer active.')
    if (action.type === 'deposit') {
      if (!Number.isSafeInteger(action.value) || action.value <= 0 || action.value > 100000000000) throw Error('Invalid deposit.')
      const allocation = Math.min(action.value, g.target - g.balance)
      if (allocation > s.wallet) throw Error('Not enough available demo wallet funds.')
      s.wallet -= allocation; g.balance += allocation; event(g, 'Deposit allocated', allocation)
      if (g.balance === g.target) { s.wallet += g.balance; event(g, 'Target completed · returned to wallet', g.balance); g.balance = 0; g.status = 'completed' }
    } else {
      if (g.balance === 0) throw Error('This goal has no funds to release.')
      g.status = 'pending'; g.due = now + s.noticeMinutes * 60000; event(g, 'Full release requested', g.balance)
    }
  }
  return s
}
export function validState(value: unknown): value is State {
  try {
    const s = value as State
    const integer = (v: number) => Number.isSafeInteger(v) && v >= 0
    return s.version === 1 && integer(s.wallet) && integer(s.total) && integer(s.offset) && Number.isInteger(s.noticeMinutes) && s.noticeMinutes >= 1 && s.noticeMinutes <= 10080 && Array.isArray(s.goals) && Array.isArray(s.events) && new Set(s.goals.map(g => g.id)).size === s.goals.length && s.goals.every(g => typeof g.id === 'string' && typeof g.name === 'string' && g.name.length <= 80 && integer(g.created) && integer(g.target) && g.target > 0 && integer(g.balance) && g.balance <= g.target && ['active','pending','completed','released'].includes(g.status) && (g.status !== 'pending' || integer(g.due!)) && (!['completed','released'].includes(g.status) || g.balance === 0)) && s.events.every(e => typeof e.id === 'string' && typeof e.name === 'string' && typeof e.type === 'string' && typeof e.goalId === 'string' && integer(e.amount) && integer(e.time)) && s.wallet + s.goals.reduce((a,g) => a + g.balance, 0) === s.total
  } catch { return false }
}
