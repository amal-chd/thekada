import { useEffect, useRef, useState } from 'react'
import { Btn } from './kit'

/**
 * The page's main action, kept in thumb reach on phones. It arrives once the opening
 * section has gone and leaves again when `until` (the closing form or banner) comes into view.
 */
export default function ActionBar({ title, note, logo, action, until }: { title: string; note?: string; logo?: string; action: { label: string; to: string }; /** id of the section that already offers the same action. */ until: string }) {
  const mark = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const start = mark.current
    const end = document.getElementById(until)
    if (!start || !end) return
    // Everything above the screen counts as seen, so a jump past either mark still registers.
    const past = { start: false, end: false }
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => { past.end = e.isIntersecting })
      setShow(past.start && !past.end)
    }, { rootMargin: '100000px 0px 0px 0px' })
    // The mark is at the foot of the opening section; `end` counts as soon as it shows.
    const gone = new IntersectionObserver(([e]) => {
      past.start = !e.isIntersecting
      setShow(past.start && !past.end)
    }, { rootMargin: '0px 0px 100000px 0px' })
    gone.observe(start)
    seen.observe(end)
    return () => { gone.disconnect(); seen.disconnect() }
  }, [until])
  return (
    <>
      <div ref={mark} aria-hidden className="h-0" />
      <div className="kv-action-bar md:hidden" data-show={show} inert={!show}>
        {logo && <img src={logo} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 rounded-[10px] object-cover" />}
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[0.9375rem] font-semibold text-[var(--kv-ink)]">{title}</span>
          {note && <span className="block truncate text-[0.8125rem] text-slate-600">{note}</span>}
        </p>
        <Btn to={action.to} className="shrink-0 !px-4">{action.label}</Btn>
      </div>
    </>
  )
}
