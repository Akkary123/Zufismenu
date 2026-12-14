import { useEffect } from 'react'

/** Adds `.is-in` to every `.reveal` element as it scrolls into view. */
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    // Watch for cards mounted later (e.g. switching fridge shelves).
    const mo = new MutationObserver(() =>
      document.querySelectorAll('.reveal:not(.is-in):not([data-rv])').forEach((el) => {
        el.dataset.rv = '1'
        io.observe(el)
      })
    )
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Locks page scroll while a sheet/modal is open. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return
    const y = window.scrollY
    const b = document.body.style
    const prev = { position: b.position, top: b.top, width: b.width }
    Object.assign(b, { position: 'fixed', top: `-${y}px`, width: '100%' })
    return () => {
      Object.assign(b, prev)
      window.scrollTo(0, y)
    }
  }, [locked])
}
