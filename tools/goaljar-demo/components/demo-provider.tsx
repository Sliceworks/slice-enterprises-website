'use client'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Action, State, seed, transact, validState } from '@/lib/demo-engine'
const KEY = 'goaljar-demo-v1'
const Context = createContext<{ state: State | null; error: string; act: (a: Action) => boolean; reset: () => void }>({ state: null, error: '', act: () => false, reset: () => {} })
export const useDemo = () => useContext(Context)
export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State | null>(null)
  const current = useRef<State | null>(null)
  const [error, setError] = useState('')
  function save(next: State) {
    sessionStorage.setItem(KEY, JSON.stringify(next))
    current.current = next; setState(next)
  }
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : seed()
      if (!validState(parsed)) throw Error('Invalid saved demo')
      save(transact(parsed, { type: 'settle' }))
    } catch { const fresh = seed(); current.current = fresh; setState(fresh); setError('Saved demo could not be loaded. A fresh demo is shown; use Reset demo to retry saving.') }
    const timer = setInterval(() => {
      const s = current.current
      if (s?.goals.some(g => g.status === 'pending' && g.due! <= Date.now() + s.offset)) {
        try { save(transact(s, { type: 'settle' })) } catch { setError('Could not save the release. Allow browser storage and try again.') }
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  function act(action: Action) {
    try { if (!current.current) return false; save(transact(current.current, action)); setError(''); return true }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to save demo changes.'); return false }
  }
  function reset() { try { save(seed()); setError('') } catch { setError('Browser storage is unavailable.') } }
  return <Context.Provider value={{ state, error, act, reset }}>{children}</Context.Provider>
}
