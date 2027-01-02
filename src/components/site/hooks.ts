import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

/** Follows a media query. False in the prerendered page, so the first client render matches it. */
export function useMedia(query: string) {
  const subscribe = useCallback((changed: () => void) => {
    const m = window.matchMedia(query)
    m.addEventListener('change', changed)
    return () => m.removeEventListener('change', changed)
  }, [query])
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

/** Keeps something mounted for `ms` after it closes, so CSS can animate it out. */
export function useExit(open: boolean, ms = 220) {
  const [lingering, setLingering] = useState(false)
  const [was, setWas] = useState(open)
  if (was !== open) { setWas(open); setLingering(!open) }
  useEffect(() => {
    if (!lingering) return
    const t = setTimeout(() => setLingering(false), ms)
    return () => clearTimeout(t)
  }, [lingering, ms])
  return open || lingering
}

/**
 * True once the element is within a screen of view. Pinned stages use it to fetch
 * pictures that still sit under another one, where lazy loading would miss them.
 */
export function useNear(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); seen.disconnect() }
    }, { rootMargin: '100% 0px' })
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [ref])
  return near
}

/**
 * Which child of a list is being read: the last one whose top has passed `line`
 * (a share of the screen height). Counting them means a fast scroll can't skip one.
 */
export function usePassed(list: RefObject<Element | null>, line: number, enabled = true) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (!enabled) return
    const passed = new Set<Element>()
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? passed.add(e.target) : passed.delete(e.target)))
        setCurrent(Math.max(0, passed.size - 1))
      },
      { rootMargin: `100000px 0px -${Math.round((1 - line) * 100)}% 0px` },
    )
    Array.from(list.current?.children ?? []).forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [list, line, enabled])
  return current
}
