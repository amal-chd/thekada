import { useRef, type CSSProperties, type FocusEvent } from 'react'
import { Link } from 'react-router-dom'
import { Container, Eyebrow, SectionTitle, TextLink } from '../site/kit'
import { WorkShot } from '../site/media'
import { PRODUCTS } from '../../data/agency'
import { WORK, type WorkItem } from '../../data/work'
import { caseStudies } from '../../data/caseStudies'

const FEATURED = ['task-pilot', 'raman-caterings', 'the-kada', 'kada-dine', 'nexstep-europe', 'kada-stay', 'sellix', 'inspiro-26', 'whichott']

const STATS = [
  { n: String(WORK.length), label: 'Projects built' },
  { n: String(PRODUCTS.length), label: 'Our own products' },
  { n: String(WORK.filter((w) => w.category === 'Client software' || w.category === 'Websites').length), label: 'Client projects' },
  { n: '100%', label: 'Code you own' },
]

/**
 * Projects on a horizontal track. On desktop the section pins and scrolling down moves the
 * track sideways (CSS scroll timeline, see home.css). On touch, short windows, older
 * browsers and with reduced motion it is an ordinary sideways-scrolling row.
 */
export default function WorkTrack() {
  const wrap = useRef<HTMLDivElement>(null)
  const items = FEATURED.map((slug) => WORK.find((w) => w.slug === slug)).filter((w): w is WorkItem => !!w)

  // While pinned, a project reached with the Tab key may be off to the side: scroll to it.
  const onFocus = (e: FocusEvent<HTMLUListElement>) => {
    const el = wrap.current
    const card = e.target.closest('li')
    if (!el || !card || !e.target.matches(':focus-visible')) return
    const travel = el.offsetHeight - window.innerHeight
    if (getComputedStyle(e.currentTarget).overflowX !== 'visible' || travel <= 0) return
    const i = Array.from(e.currentTarget.children).indexOf(card)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (travel * i) / (items.length - 1) })
  }

  return (
    <section className="bg-[var(--kv-ink)]">
      <div ref={wrap} className="kv-track" style={{ '--n': items.length } as CSSProperties}>
        <div className="kv-track-pin">
          <Container className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow block dark>Selected work</Eyebrow>
              <SectionTitle dark className="mt-4">Real software for real businesses</SectionTitle>
            </div>
            <span className="shrink-0"><TextLink to="/work" dark>All {WORK.length} projects</TextLink></span>
          </Container>

          <ul aria-label="Projects" className="kv-track-row no-scrollbar" onFocus={onFocus}>
            {items.map((item) => (
              <li key={item.slug} className="kv-track-card">
                <Link to={item.slug in caseStudies ? `/work/${item.slug}` : item.productPage ?? '/work'} className="group block rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <WorkShot item={item} className="aspect-[4/3]" />
                  <span className="mt-5 flex items-baseline justify-between gap-4">
                    <span role="heading" aria-level={3} className="text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">{item.name}</span>
                    <span className="shrink-0 text-sm text-slate-400">{item.industry}</span>
                  </span>
                  <span className="mt-1.5 line-clamp-3 block text-[0.9375rem] leading-relaxed text-slate-300 lg:line-clamp-2">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Container className="hidden lg:block">
            <div aria-hidden className="kv-track-bar"><span /></div>
          </Container>
        </div>
      </div>

      <Container className="pb-20 pt-14 sm:pb-28 sm:pt-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-[0.9375rem] text-slate-300">{s.label}</dt>
              <dd className="text-[3.25rem] font-semibold leading-none tracking-[-0.05em] text-white sm:text-[4.5rem]">{s.n}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
