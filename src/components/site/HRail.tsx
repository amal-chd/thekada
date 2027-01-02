import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container, Eyebrow, SectionTitle, FadeIn, TextLink } from './kit'

type Tone = 'white' | 'canvas' | 'band' | 'ink'
const BG: Record<Tone, string> = { white: 'bg-white', canvas: 'bg-[var(--kv-canvas)]', band: 'bg-[var(--kv-band)]', ink: 'bg-[var(--kv-ink)]' }

const arrowCls = (dark: boolean) => `flex h-12 w-12 items-center justify-center rounded-full border transition-colors disabled:pointer-events-none disabled:opacity-35 ${dark ? 'border-white/30 text-white hover:bg-white hover:text-[var(--kv-ink)]' : 'border-[var(--kv-line)] bg-white text-[var(--kv-ink)] hover:border-[var(--kv-ink)] hover:bg-[var(--kv-ink)] hover:text-white'}`

/**
 * A section with a heading and a horizontal, snap-scrolling row of cards.
 * The row bleeds to the screen edge but starts in line with the page container.
 * Touch: swipe. Desktop: arrow buttons (shown only when there is more to see) or trackpad.
 */
export default function HRail({
  eyebrow, title, subtitle, link, tone = 'white', itemClassName, label, footer, children,
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  link?: { to: string; label: string }
  tone?: Tone
  /** Width classes for each card, e.g. `w-[80vw] max-w-[21.25rem] sm:w-[22.5rem]`. */
  itemClassName: string
  /** Accessible name for the list. */
  label: string
  footer?: ReactNode
  children: ReactNode
}) {
  const dark = tone === 'ink'
  const rail = useRef<HTMLUListElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const update = () => {
      const start = el.scrollLeft < 8
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }))
      // The bar shows how much of the row has been seen.
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth)})`
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  const move = (dir: 1 | -1) => {
    const el = rail.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    const step = card.getBoundingClientRect().width + 24
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor(el.clientWidth / step) - 1), behavior: 'smooth' })
  }

  const scrollable = !(edge.start && edge.end)

  return (
    <section className={`${BG[tone]} py-14 sm:py-24`}>
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <FadeIn className="min-w-0 max-w-2xl">
            {eyebrow && <Eyebrow block dark={dark}>{eyebrow}</Eyebrow>}
            <SectionTitle dark={dark} className={eyebrow ? 'mt-4' : ''}>{title}</SectionTitle>
            {subtitle && <p className={`mt-4 text-[0.9375rem] leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
          </FadeIn>
          <div className="flex shrink-0 items-center gap-5">
            {link && <TextLink to={link.to} dark={dark}>{link.label}</TextLink>}
            {scrollable && (
              <div className="hidden gap-2 sm:flex">
                <button type="button" aria-label={`Previous: ${label}`} onClick={() => move(-1)} disabled={edge.start} className={arrowCls(dark)}>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label={`Next: ${label}`} onClick={() => move(1)} disabled={edge.end} className={arrowCls(dark)}>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>

      <ul
        ref={rail}
        aria-label={label}
        tabIndex={scrollable ? 0 : undefined}
        className="kv-rail no-scrollbar touch-pan-x-scroll mt-8 flex sm:mt-10 snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-3 pt-1 sm:gap-6 sm:[padding-inline:max(2rem,calc((100%-75rem)/2+2rem))] sm:[scroll-padding-inline:max(2rem,calc((100%-75rem)/2+2rem))]"
      >
        {Children.map(children, (child) => <li className={`shrink-0 snap-start ${itemClassName}`}>{child}</li>)}
      </ul>

      {scrollable && (
        <Container>
          <div aria-hidden className={`mt-8 h-[3px] overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-[var(--kv-line)]'}`}>
            <span ref={bar} className={`block h-full origin-left rounded-full transition-transform duration-300 ease-out ${dark ? 'bg-white' : 'bg-blue-600'}`} style={{ transform: 'scaleX(.3)' }} />
          </div>
        </Container>
      )}

      {footer && <Container>{footer}</Container>}
    </section>
  )
}
