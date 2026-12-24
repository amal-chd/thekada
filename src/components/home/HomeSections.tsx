import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  Container, Eyebrow, SerifTitle, Btn, TextLink, MediaPanel, BrowserFrame, PhoneFrame, FadeIn,
} from '../site/kit'
import { PROCESS, SHOTS } from '../../data/agency'
import { ProductShot, SiteShot, WebShot, WorkShot } from '../site/media'
import { caseStudies } from '../../data/caseStudies'
import { WORK, type WorkCategory, type WorkItem } from '../../data/work'

/* ─────────────── Hero ─────────────── */

type HeroSlide = {
  key: string
  tab: string
  caption: string
  href: string
  linkLabel: string
  render: () => ReactNode
}

const HERO_SLIDES: HeroSlide[] = [
  {
    key: 'web',
    tab: 'Web platforms',
    caption: 'The Kada — food ordering we built and run',
    href: 'https://order.thekada.in',
    linkLabel: 'order.thekada.in',
    render: () => (
      <>
        <div className="absolute left-[5%] top-[8%] w-[72%]">
          <BrowserFrame src={SHOTS.webOrder} alt="order.thekada.in — browse restaurants" url="order.thekada.in" />
        </div>
        <PhoneFrame src={SHOTS.mOrderRest} alt="order.thekada.in on a phone — menu and cart" className="absolute bottom-[4%] right-[6%] w-[21%]" />
      </>
    ),
  },
  {
    key: 'mobile',
    tab: 'Mobile apps',
    caption: 'Customer, host and rider apps on iOS & Android',
    href: '/products/the-kada',
    linkLabel: 'The Kada apps',
    render: () => (
      <div className="absolute inset-0 flex items-start justify-center gap-[3.5%] pt-[6%]">
        <PhoneFrame src={SHOTS.customerHome} alt="The Kada customer app" className="w-[19%] max-w-[190px]" />
        <PhoneFrame src={SHOTS.hostToday} alt="Kada Stay host app" className="mt-[3%] w-[19%] max-w-[190px]" />
        <PhoneFrame src={SHOTS.hostDark} alt="Kada Stay host app in dark mode" className="mt-[6%] w-[19%] max-w-[190px]" />
        <PhoneFrame src={SHOTS.riderLogin} alt="Kada Rider app" className="mt-[9%] w-[19%] max-w-[190px]" />
      </div>
    ),
  },
  {
    key: 'business',
    tab: 'Business software',
    caption: 'Task Pilot — construction management for Kurickal Developers',
    href: '/work/task-pilot',
    linkLabel: 'Read the case study',
    render: () => (
      <>
        <div className="absolute left-[5%] top-[8%] w-[66%]">
          <BrowserFrame src="/shots/work/task-pilot.webp" alt="Task Pilot for Kurickal Developers" url="kurickaldevelopers.vercel.app" />
        </div>
        <PhoneFrame src="/shots/work/task-pilot-m.webp" alt="Task Pilot mobile app for site teams" className="absolute bottom-[4%] right-[7%] w-[20%]" />
      </>
    ),
  },
  {
    key: 'sites',
    tab: 'Client websites',
    caption: 'Raman Caterings — website with online quotations',
    href: '/work/raman-caterings',
    linkLabel: 'Read the case study',
    render: () => (
      <>
        <div className="absolute left-[4%] top-[14%] w-[44%] rotate-[-2deg]">
          <BrowserFrame src="/shots/work/nexstep.webp" alt="NexStep Europe website" url="nexstep-gilt.vercel.app" />
        </div>
        <div className="absolute left-[28%] top-[7%] w-[56%]">
          <BrowserFrame src="/shots/work/raman.webp" alt="Raman Caterings website" url="ramancatering.vercel.app" />
        </div>
        <PhoneFrame src="/shots/work/raman-m.webp" alt="Raman Caterings on a phone" className="absolute bottom-[4%] right-[4%] w-[19%]" />
      </>
    ),
  },
]

const SLIDE_MS = 6000

export function Hero() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = HERO_SLIDES[i]

  useEffect(() => {
    if (reduce || paused) return
    const t = window.setTimeout(() => setI((x) => (x + 1) % HERO_SLIDES.length), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [i, paused, reduce])

  const external = slide.href.startsWith('http')

  return (
    <section className="relative overflow-hidden bg-[var(--kv-canvas)] pb-16 pt-[108px] sm:pb-24 sm:pt-[124px]">
      <div aria-hidden className="kv-dots pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 rounded-full opacity-50" style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.18) 0%, transparent 65%)' }} />
      <Container className="relative text-center">
        <a
          href="#work-showcase"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--kv-line)] bg-white px-3 py-1.5 text-[13px] font-medium text-slate-600 shadow-sm hover:border-blue-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          India-based software studio · remote projects welcome worldwide
        </a>
        <h1 className="mx-auto mt-2 sm:mt-5 max-w-4xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--kv-ink)] sm:text-[3.2rem] lg:text-[4rem] text-balance break-words">
          Software your business <span className="text-blue-600">runs on</span>, built and run by us
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Web apps, mobile apps, business systems and websites — built by the team behind the Kada platform, open to remote projects worldwide, with a fixed quote before you pay.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Btn to="/start-project" variant="primary" size="lg">Start a project</Btn>
          <Btn to="/work" variant="outline" size="lg">See our work</Btn>
        </div>

        <div
          id="work-showcase"
          className="mx-auto mt-10 max-w-[1080px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div role="tablist" aria-label="What we build" className="mx-auto mb-4 grid max-w-full grid-cols-2 gap-1 rounded-[10px] border border-[var(--kv-line)] bg-white p-1 sm:inline-flex">
            {HERO_SLIDES.map((s, k) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className={`relative min-h-[40px] shrink-0 overflow-hidden rounded-[7px] px-3 py-2 text-[13px] font-semibold transition-colors sm:px-4 sm:text-sm ${k === i ? 'bg-[var(--kv-ink)] text-white' : 'text-slate-600 hover:text-[var(--kv-ink)]'}`}
              >
                {s.tab}
                {k === i && !reduce && !paused && (
                  <motion.span
                    key={`bar-${i}`}
                    className="absolute bottom-0 left-0 h-[2px] bg-blue-400"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>

          <MediaPanel shade="ocean" className="aspect-[4/3] sm:aspect-[16/9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                {slide.render()}
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-5 left-5 z-20 hidden [transform:translateZ(60px)] sm:flex">
              <span className="inline-flex min-w-0 items-center gap-3 rounded-[10px] border border-white/70 bg-white/95 px-3.5 py-2.5 text-left shadow-xl backdrop-blur">
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold text-[var(--kv-ink)] sm:text-sm">{slide.caption}</span>
                  {external ? (
                    <a href={slide.href} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-600 hover:underline">{slide.linkLabel} ↗</a>
                  ) : (
                    <Link to={slide.href} className="text-xs font-semibold text-blue-600 hover:underline">{slide.linkLabel} →</Link>
                  )}
                </span>
              </span>
            </div>
          </MediaPanel>
          <p className="mt-3 text-sm text-slate-600 sm:hidden">
            <span className="font-semibold text-[var(--kv-ink)]">{slide.caption}</span>{' · '}
            {external ? (
              <a href={slide.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600">{slide.linkLabel} ↗</a>
            ) : (
              <Link to={slide.href} className="font-semibold text-blue-600">{slide.linkLabel} →</Link>
            )}
          </p>
        </div>
      </Container>
    </section>
  )
}

/* ─────────────── Products and works we built and run ─────────────── */

const SHOWCASE_TABS: { id: 'All' | WorkCategory; label: string }[] = [
  { id: 'All', label: 'All systems' },
  { id: 'Client software', label: 'Client software' },
  { id: 'Kada platform', label: 'Kada platform' },
  { id: 'Products', label: 'Products & SaaS' },
  { id: 'Websites', label: 'Websites' },
]

const FEATURED_SLUGS = [
  'task-pilot',
  'the-kada',
  'kada-dine',
  'raman-caterings',
  'kada-stay',
  'sellix',
  'nexstep-europe',
  'inspiro-26',
  'whichott',
]

function getStatusBadge(item: WorkItem) {
  if (item.slug === 'the-kada' || item.slug === 'kada-dine') return 'App Store & Play'
  if (item.slug === 'kada-delivery') return 'Google Play'
  if (item.slug === 'kada-mess') return 'Launching in app'
  if (item.slug === 'kada-ledger') return 'Early access'
  if (item.category === 'Client software') return 'Client project'
  if (item.category === 'Products') return 'Product build'
  if (item.category === 'Websites') return 'Website project'
  return 'Kada product'
}

function ShowcaseCard({ item }: { item: WorkItem }) {
  const hasCase = item.slug in caseStudies
  const caseStudyUrl = hasCase ? `/work/${item.slug}` : undefined
  const primaryUrl = caseStudyUrl ?? item.productPage ?? item.liveUrl
  const isExternal = !caseStudyUrl && !item.productPage && !!item.liveUrl
  const status = getStatusBadge(item)
  const isUpcoming = item.slug === 'kada-mess' || item.slug === 'kada-ledger'

  return (
    <article className="group flex h-full flex-col justify-between rounded-[14px] border border-[var(--kv-line)] bg-white p-4.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md sm:p-6">
      <div className="flex-1 flex flex-col">
        {/* Card Header */}
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {item.logo ? (
              <img src={item.logo} alt="" className="h-6 w-6 shrink-0 rounded-[6px] object-contain p-0.5 bg-slate-50 border border-slate-200/60" />
            ) : (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-blue-50 text-[11px] font-bold text-blue-700 border border-blue-200/60">
                {item.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span className="truncate text-xs font-semibold uppercase tracking-[0.06em] text-slate-500">
              {item.client ? `${item.client} · ` : ''}{item.category}
            </span>
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
              isUpcoming
                ? 'bg-amber-50 text-amber-800 border-amber-200/60'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200/60'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isUpcoming ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'
              }`}
            />
            {status}
          </span>
        </div>

        {/* Visual Preview */}
        <div className="mb-4">
          {item.image ? (
            <WorkShot item={item} className="aspect-[16/10]" />
          ) : (
            <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[18px] border border-blue-100 bg-[radial-gradient(circle_at_75%_15%,#fff_0%,transparent_35%),linear-gradient(145deg,#dbeafe,#eef2ff_48%,#d9f2ff)] p-4 text-center shadow-xs">
              {item.logo ? (
                <img src={item.logo} alt="" className="h-11 w-11 rounded-xl object-contain drop-shadow" />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-base font-bold text-white shadow-sm">
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
              )}
              <p className="text-xs font-semibold text-slate-700">{item.name}</p>
              <p className="text-[11px] text-slate-500">{item.type}</p>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--kv-ink)] group-hover:text-blue-600 transition-colors">
            {primaryUrl && !isExternal ? (
              <Link to={primaryUrl}>{item.name}</Link>
            ) : primaryUrl ? (
              <a href={primaryUrl} target="_blank" rel="noopener noreferrer">{item.name}</a>
            ) : (
              item.name
            )}
          </h3>
          <p className="mt-1 text-xs font-medium text-blue-600">
            {item.industry} · {item.type}
          </p>
          <p className="mt-2 text-[13px] sm:text-[14px] leading-relaxed text-slate-600 line-clamp-3">
            {item.description}
          </p>
          <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <span key={tech} className="rounded-[4px] border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--kv-line)] pt-3 text-xs font-semibold">
        <div className="flex items-center gap-3">
          {caseStudyUrl && (
            <Link to={caseStudyUrl} className="inline-flex min-h-[44px] items-center gap-1 text-[var(--kv-ink)] hover:text-blue-600 touch-manipulation">
              Case study <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {item.productPage && (
            <Link to={item.productPage} className="inline-flex min-h-[44px] items-center gap-1 text-[var(--kv-ink)] hover:text-blue-600 touch-manipulation">
              Product page <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        {item.liveUrl && (
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-slate-500 hover:text-blue-600 touch-manipulation"
          >
            Live site <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  )
}

export function ProductMarquee() {
  const [filter, setFilter] = useState<'All' | WorkCategory>('All')
  const [showAll, setShowAll] = useState(false)
  const railRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const itemsForCategory = filter === 'All' ? WORK : WORK.filter((w) => w.category === filter)
  const displayedItems = filter === 'All' && !showAll
    ? WORK.filter((w) => FEATURED_SLUGS.includes(w.slug))
    : itemsForCategory

  const updateScrollState = () => {
    const el = railRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  useEffect(() => {
    updateScrollState()
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [displayedItems])

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return
    const card = railRef.current.querySelector<HTMLElement>('[data-showcase-card]')
    const step = card ? card.offsetWidth + 16 : 320
    railRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    })
  }

  const handleFilterChange = (newFilter: 'All' | WorkCategory) => {
    setFilter(newFilter)
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }

  return (
    <section id="products-and-works" className="border-t border-[var(--kv-line)] bg-[var(--kv-canvas)] py-16 sm:py-24">
      <Container>
        <FadeIn className="text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          <Eyebrow className="justify-center">Selected work</Eyebrow>
          </div>
          <SerifTitle className="mt-4 max-w-3xl mx-auto text-3xl sm:text-[2.6rem] text-balance">
            Client projects and <span className="text-blue-600">products we build and run</span>
          </SerifTitle>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-700">
            We build and run our own food ordering, restaurant POS, stays and delivery products. On client work, the same team takes projects from discovery through launch and support.
          </p>
        </FadeIn>
      </Container>

      <Container className="mt-10 sm:mt-12">
        {/* Filters (left) and rail arrows (right) share one toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--kv-line)] pb-4">
          <div className="no-scrollbar touch-pan-x-scroll -mx-5 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 sm:mx-0 sm:flex-wrap sm:scroll-px-0 sm:px-0" role="group" aria-label="Filter work">
            {SHOWCASE_TABS.map((tab) => {
              const active = filter === tab.id
              const count = tab.id === 'All' ? WORK.length : WORK.filter((w) => w.category === tab.id).length
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[42px] shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-[8px] border px-3.5 py-2 text-[13px] font-semibold transition-colors touch-manipulation active:scale-[0.98] ${
                    active
                      ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white'
                      : 'border-[var(--kv-line)] bg-white text-[var(--kv-ink)] hover:border-slate-400'
                  }`}
                >
                  {tab.label}
                  <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => scrollRail('left')}
              disabled={!canScrollLeft}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kv-line)] bg-white text-[var(--kv-ink)] transition-colors hover:border-[var(--kv-ink)] disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => scrollRail('right')}
              disabled={!canScrollRight}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kv-line)] bg-white text-[var(--kv-ink)] transition-colors hover:border-[var(--kv-ink)] disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Project Cards: Horizontal Snap Rail */}
        <div
          ref={railRef}
          className="no-scrollbar touch-pan-x-scroll -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 pt-1 sm:mx-0 sm:scroll-px-0 sm:px-0 md:gap-6"
        >
          {displayedItems.map((item) => (
            <div
              key={item.slug}
              data-showcase-card
              className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col sm:w-[360px] md:w-[380px]"
            >
              <ShowcaseCard item={item} />
            </div>
          ))}
        </div>

        {filter === 'All' && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => {
                setShowAll((v) => !v)
                railRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--kv-ink)] bg-transparent px-5 py-2.5 text-[15px] font-semibold text-[var(--kv-ink)] transition-colors hover:bg-[var(--kv-ink)] hover:text-white touch-manipulation active:scale-[0.98]"
            >
              {showAll ? `Show ${FEATURED_SLUGS.length} featured only` : `Show all ${WORK.length} projects and products`}
              <ArrowRight className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}

        {/* Bottom Trust & Capability Strip */}
        <div className="mt-14 rounded-[14px] border border-[var(--kv-line)] bg-white p-6 sm:mt-16 sm:p-10">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <div className="border-[var(--kv-line)] pr-4 lg:border-r lg:pr-6">
              <p className="font-serif-display text-4xl text-blue-600 sm:text-5xl">{WORK.length}</p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[var(--kv-ink)]">Portfolio items</p>
              <p className="mt-1 text-xs text-slate-600">Client work, our products and websites</p>
            </div>
            <div className="border-[var(--kv-line)] pr-4 lg:border-r lg:px-6">
              <p className="font-serif-display text-4xl text-blue-600 sm:text-5xl">{WORK.filter((item) => item.category === 'Kada platform').length}</p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[var(--kv-ink)]">Kada product builds</p>
              <p className="mt-1 text-xs text-slate-600">Ordering, POS, stays, delivery, meal plans and ledger</p>
            </div>
            <div className="border-[var(--kv-line)] pr-4 lg:border-r lg:px-6">
              <p className="font-serif-display text-4xl text-blue-600 sm:text-5xl">{WORK.filter((item) => item.category === 'Client software').length}</p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[var(--kv-ink)]">Client case studies</p>
              <p className="mt-1 text-xs text-slate-600">Construction, catering, recruitment and events</p>
            </div>
            <div className="lg:pl-6">
              <p className="font-serif-display text-4xl text-blue-600 sm:text-5xl">Yours</p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[var(--kv-ink)]">Code ownership</p>
              <p className="mt-1 text-xs text-slate-600">Source, design files and handover are covered in the written scope</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--kv-line)] pt-6 sm:flex-row">
            <p className="text-sm font-medium text-slate-700 text-center sm:text-left">
              Have an idea for a custom web system, mobile app, or SaaS product?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Btn to="/work" variant="outline">Browse all case studies</Btn>
              <Btn to="/start-project" variant="dark">Start your project with us</Btn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ─────────────── How we work — step slider ─────────────── */

const STEP_VISUALS: string[][] = [
  ['Your idea', 'Discovery call', 'Problem statement'],
  ['Scope & screens', 'Fixed quote', 'Signed timeline'],
  ['Design sprint', 'Weekly build', 'Staging demo'],
  ['Store submission', 'Go live', 'Monitor & improve'],
]

export function ProcessSlider() {
  const [i, setI] = useState(0)
  const n = PROCESS.length
  const step = PROCESS[i]
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <FadeIn>
          <Eyebrow block>How we work</Eyebrow>
          <SerifTitle className="mt-4 max-w-2xl">From first call to launch, in four clear steps</SerifTitle>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-700">
            A written process, so you always know what is being built, when, and for how much. Nothing is a surprise — not the scope, not the invoice, not the launch date.
          </p>
        </FadeIn>

        <div className="mt-10 flex items-center gap-4">
          <button type="button" aria-label="Previous step" onClick={() => setI((i - 1 + n) % n)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--kv-line)] text-slate-500 hover:border-[var(--kv-ink)] hover:text-[var(--kv-ink)] active:bg-slate-100 transition-colors sm:h-9 sm:w-9">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="relative h-1.5 flex-1 rounded-full bg-slate-200">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-blue-600" animate={{ width: `${((i + 1) / n) * 100}%` }} transition={{ duration: 0.35 }} />
          </div>
          <button type="button" aria-label="Next step" onClick={() => setI((i + 1) % n)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--kv-line)] text-slate-500 hover:border-[var(--kv-ink)] hover:text-[var(--kv-ink)] active:bg-slate-100 transition-colors sm:h-9 sm:w-9">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, k) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setI(k)}
              aria-pressed={k === i}
              className={`rounded-[12px] p-5 text-left transition-colors ${k === i ? 'border-2 border-[var(--kv-ink)] bg-[var(--kv-band)]' : 'border-2 border-transparent bg-[var(--kv-band)]/60 hover:bg-[var(--kv-band)]'}`}
            >
              <p className="text-base font-semibold text-[var(--kv-ink)]">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <MediaPanel shade="sky" className="hidden aspect-[4/3] sm:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col items-center justify-center gap-3 p-6"
              >
                <div className="flex w-full max-w-[280px] flex-col items-center gap-3 rounded-[8px] border border-dashed border-white/80 p-6">
                  {STEP_VISUALS[i].map((s, k) => (
                    <div key={s} className="flex w-full flex-col items-center gap-3">
                      <span className="w-full rounded border border-white bg-white/70 px-4 py-2.5 text-center text-[15px] font-medium text-[var(--kv-ink)] shadow-sm">{s}</span>
                      {k < STEP_VISUALS[i].length - 1 && <span className="text-lg leading-none text-white">↓</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </MediaPanel>
          <div className="min-w-0">
            <SerifTitle as="h3" className="!text-[2rem]">
              Step {i + 1}: <em className="italic">{step.title}</em>
            </SerifTitle>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-700">{step.desc}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-[6px] border border-[var(--kv-line)] bg-[var(--kv-band)] px-3 py-2 text-sm font-semibold text-[var(--kv-ink)]">
              You get: {step.output}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ─────────────── Case study carousel ─────────────── */

const CASES: { slug: string; url?: string }[] = [
  { slug: 'task-pilot', url: 'kurickaldevelopers.vercel.app' },
  { slug: 'raman-caterings', url: 'ramancatering.vercel.app' },
  { slug: 'the-kada', url: 'order.thekada.in/restaurant' },
  { slug: 'kada-stay' },
]

export function CaseCarousel() {
  const [i, setI] = useState(0)
  const item = CASES[i]
  const c = caseStudies[item.slug]
  if (!c) return null
  const facts = [
    { k: c.client ? 'Client' : 'Industry', v: c.client ?? c.industry },
    { k: 'Built', v: c.type },
  ]
  return (
    <section className="bg-[var(--kv-band)] py-16 sm:py-24">
      <Container>
        <FadeIn className="text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--kv-ink)] sm:text-[2.75rem] text-balance">
            <span className="text-blue-600">Built for real businesses,</span> from construction firms to caterers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-slate-700">Client systems and our own products — designed and engineered by our team.</p>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-12 grid gap-5 lg:grid-cols-2"
          >
            <div className="flex min-w-0 flex-col border border-[var(--kv-ink)]/25 bg-[var(--kv-band)]">
              <div className="flex-1 p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  {c.logo ? (
                    <img src={c.logo} alt="" className="h-9 w-9 rounded-[8px] bg-white object-contain p-0.5" />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-[8px] text-xs font-bold text-white" style={{ background: c.color }}>
                      {c.name.split(' ').map((w) => w[0]).join('')}
                    </span>
                  )}
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--kv-ink)]">{c.name}</span>
                </div>
                <p className="font-serif-display mt-8 text-[1.75rem] leading-[1.15] text-[var(--kv-ink)] sm:text-[2.1rem]">{c.solution}</p>
              </div>
              <div className="grid grid-cols-2 border-t border-[var(--kv-ink)]/25">
                {facts.map((f) => (
                  <div key={f.k} className="p-6 sm:px-9">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{f.k}</p>
                    <p className="mt-1.5 text-base font-semibold text-blue-600">{f.v}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--kv-ink)]/25 p-6 sm:px-9">
                <TextLink to={`/work/${c.slug}`}>Read the full case study</TextLink>
              </div>
            </div>

            <div className="min-h-[340px] min-w-0">
              {item.slug === 'the-kada'
                ? <WebShot src={SHOTS.webRestaurant} url={item.url ?? ''} alt="The Kada — restaurant page" className="h-full min-h-[340px]" />
                : c.shots?.web?.[0]
                  ? <SiteShot web={c.shots.web[0]} mobile={c.shots.mobile} url={item.url ?? ''} alt={`${c.name} — real screenshot`} shade={i % 2 ? 'dusk' : 'ocean'} className="h-full min-h-[340px]" />
                  : <ProductShot slug={c.slug} name={c.name} logo={c.logo} points={c.features.map((f) => f.title)} className="h-full min-h-[340px]" />}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            {CASES.map((x, k) => (
              <button
                key={x.slug}
                type="button"
                aria-label={`Show ${caseStudies[x.slug]?.name}`}
                onClick={() => setI(k)}
                className="flex h-11 items-center px-1.5 touch-manipulation"
              >
                <span className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous project" onClick={() => setI((i - 1 + CASES.length) % CASES.length)} className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:text-[var(--kv-ink)] active:bg-slate-200 transition-colors"><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next project" onClick={() => setI((i + 1) % CASES.length)} className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--kv-ink)] hover:text-blue-600 active:bg-slate-200 transition-colors"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Btn to="/work" variant="primary">See all our work</Btn>
        </div>
      </Container>
    </section>
  )
}
