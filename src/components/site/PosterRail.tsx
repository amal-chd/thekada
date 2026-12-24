import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container, Eyebrow, SerifTitle, FadeIn } from './kit'
import type { Poster } from '../../data/campaigns'

/**
 * Horizontal, snap-scrolling rail of campaign posters (4:5). Arrow buttons appear
 * only when there is more to scroll; on touch it is a plain swipe rail.
 */
export default function PosterRail({
  posters, eyebrow = 'From our feed', title, subtitle, tone = 'white',
}: {
  posters: Poster[]
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  tone?: 'white' | 'band' | 'canvas'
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
  }, [posters])

  if (!posters.length) return null

  const move = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 280) + 20) * 2, behavior: 'smooth' })
  }

  // A few posters sit in a grid that fills the container; more become a swipe rail.
  const asGrid = posters.length <= 4
  const bg = tone === 'band' ? 'bg-[var(--kv-band)]' : tone === 'canvas' ? 'bg-[var(--kv-canvas)]' : 'bg-white'
  const scrollable = !asGrid && !(edge.start && edge.end)

  return (
    <section className={`${bg} py-16 sm:py-24`} aria-label={typeof title === 'string' ? title : eyebrow}>
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <FadeIn className="min-w-0 max-w-2xl">
            <Eyebrow block>{eyebrow}</Eyebrow>
            <SerifTitle className="mt-4">{title}</SerifTitle>
            {subtitle && <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{subtitle}</p>}
          </FadeIn>
          {scrollable && (
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button type="button" aria-label="Previous posters" onClick={() => move(-1)} disabled={edge.start} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kv-line)] bg-white text-[var(--kv-ink)] transition-colors hover:border-[var(--kv-ink)] disabled:pointer-events-none disabled:opacity-35">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Next posters" onClick={() => move(1)} disabled={edge.end} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kv-line)] bg-white text-[var(--kv-ink)] transition-colors hover:border-[var(--kv-ink)] disabled:pointer-events-none disabled:opacity-35">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </Container>

      {(() => {
        const card = (poster: Poster) => {
          const img = (
            <img
              src={poster.src}
              alt={poster.alt}
              width={720}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          )
          const cls = 'group block overflow-hidden rounded-[14px] border border-[var(--kv-line)] bg-slate-100 shadow-[0_18px_40px_-28px_rgba(11,27,51,0.45)]'
          return poster.to
            ? <Link to={poster.to} className={`${cls} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600`}>{img}</Link>
            : <div className={cls}>{img}</div>
        }

        if (asGrid) {
          return (
            <Container>
              <ul className={`no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 ${posters.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
                {posters.map((poster) => (
                  <li key={poster.src} className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">{card(poster)}</li>
                ))}
              </ul>
            </Container>
          )
        }

        return (
          /* Full-bleed rail, aligned to the container's left edge */
          <ul
            ref={rail}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-2 sm:[padding-inline:max(2rem,calc((100%-1200px)/2+2rem))] sm:[scroll-padding-inline:max(2rem,calc((100%-1200px)/2+2rem))]"
          >
            {posters.map((poster) => (
              <li key={poster.src} className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-[280px]">{card(poster)}</li>
            ))}
          </ul>
        )
      })()}
    </section>
  )
}
