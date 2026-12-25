import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container, Eyebrow, SectionTitle, FadeIn, TextLink } from './kit'

type Tone = 'white' | 'canvas' | 'band'
const BG: Record<Tone, string> = { white: 'bg-white', canvas: 'bg-[var(--kv-canvas)]', band: 'bg-[var(--kv-band)]' }

const arrowCls = 'flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kv-line)] bg-white text-[var(--kv-ink)] transition-colors hover:border-[var(--kv-ink)] disabled:pointer-events-none disabled:opacity-35'

/**
 * A section with a heading and a horizontal, snap-scrolling row of cards.
 * The row bleeds to the screen edge but starts in line with the page container.
 * Touch: swipe. Desktop: arrow buttons (shown only when there is more to see) or trackpad.
 */
export default function HRail({
  eyebrow, title, subtitle, link, tone = 'white', itemClassName, label, footer, children,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  link?: { to: string; label: string }
  tone?: Tone
  /** Width classes for each card, e.g. `w-[80vw] max-w-[340px] sm:w-[360px]`. */
  itemClassName: string
  /** Accessible name for the list. */
  label: string
  footer?: ReactNode
  children: ReactNode
}) {
  const rail = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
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
    <section className={`${BG[tone]} py-16 sm:py-24`}>
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <FadeIn className="min-w-0 max-w-2xl">
            <Eyebrow block>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-4">{title}</SectionTitle>
            {subtitle && <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{subtitle}</p>}
          </FadeIn>
          <div className="flex shrink-0 items-center gap-5">
            {link && <TextLink to={link.to}>{link.label}</TextLink>}
            {scrollable && (
              <div className="hidden gap-2 sm:flex">
                <button type="button" aria-label={`Previous: ${label}`} onClick={() => move(-1)} disabled={edge.start} className={arrowCls}>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label={`Next: ${label}`} onClick={() => move(1)} disabled={edge.end} className={arrowCls}>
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
        className="no-scrollbar touch-pan-x-scroll mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-3 pt-1 sm:gap-6 sm:[padding-inline:max(2rem,calc((100%-1200px)/2+2rem))] sm:[scroll-padding-inline:max(2rem,calc((100%-1200px)/2+2rem))]"
      >
        {Children.map(children, (child) => <li className={`shrink-0 snap-start ${itemClassName}`}>{child}</li>)}
      </ul>

      {footer && <Container>{footer}</Container>}
    </section>
  )
}
