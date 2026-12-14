import { createContext, useContext, useEffect, useState } from 'react'

/* "My Picks": a saved list customers can show at the counter.
   Stored on the phone only (localStorage). No online ordering. */
const KEY = 'zufis-picks-v1'
export const PicksContext = createContext(null)
export const usePicksCtx = () => useContext(PicksContext)

export function usePicksState() {
  const [picks, setPicks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(picks)) }, [picks])

  const add = (id, options = {}) =>
    setPicks((p) => [...p, { key: `${id}-${Date.now()}`, id, options, qty: 1 }])
  const remove = (key) => setPicks((p) => p.filter((x) => x.key !== key))
  const setQty = (key, qty) =>
    setPicks((p) => (qty < 1 ? p.filter((x) => x.key !== key) : p.map((x) => (x.key === key ? { ...x, qty } : x))))
  const toggleQuick = (id) =>
    setPicks((p) => (p.some((x) => x.id === id) ? p.filter((x) => x.id !== id) : [...p, { key: `${id}-${Date.now()}`, id, options: {}, qty: 1 }]))
  const has = (id) => picks.some((x) => x.id === id)
  const clear = () => setPicks([])
  const count = picks.reduce((n, x) => n + x.qty, 0)
  return { picks, add, remove, setQty, toggleQuick, has, clear, count }
}
