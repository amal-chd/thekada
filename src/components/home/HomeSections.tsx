import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import {
  Container, Eyebrow, SectionTitle, Btn, TextLink, MediaPanel, BrowserFrame, PhoneFrame, FadeIn,
} from '../site/kit'
import { PRODUCTS, SHOTS } from '../../data/agency'
import { PhoneShots, PhonesLayout, SiteLayout, SiteShot, WebShot, WorkShot } from '../site/media'
import AppDownload from '../shared/AppDownload'
import { STORE_APPS } from '../../data/storeLinks'
import { WORK, type WorkItem } from '../../data/work'
import { caseStudies } from '../../data/caseStudies'
import HRail from '../site/HRail'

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
    href: '/products/the-kada',
    linkLabel: 'See The Kada',
    render: () => <SiteLayout web={SHOTS.webOrder} mobile={SHOTS.mOrderRest} url="order.thekada.in" alt="order.thekada.in — browse restaurants" />,
  },
  {
    key: 'mobile',
    tab: 'Mobile apps',
    caption: 'Customer, host and rider apps on iOS & Android',
    href: '/products/the-kada',
    linkLabel: 'The Kada apps',
    render: () => (
      <PhonesLayout max={4} shots={[
        { src: SHOTS.customerHome, alt: 'The Kada customer app' },
        { src: SHOTS.hostToday, alt: 'Kada Stay host app' },
        { src: SHOTS.hostDark, alt: 'Kada Stay host app in dark mode' },
        { src: SHOTS.riderLogin, alt: 'Kada Rider app' },
      ]} />
    ),
  },
  {
    key: 'business',
    tab: 'Business software',
    caption: 'Task Pilot — construction management for Kurickal Developers',
    href: '/work/task-pilot',
    linkLabel: 'Read the case study',
    render: () => <SiteLayout web="/shots/work/task-pilot.webp" mobile="/shots/work/task-pilot-m.webp" url="kurickaldevelopers.vercel.app" alt="Task Pilot for Kurickal Developers" />,
  },
  {
    key: 'sites',
    tab: 'Client websites',
    caption: 'Raman Caterings — website with online quotations',
    href: '/work/raman-caterings',
    linkLabel: 'Read the case study',
    render: () => (
      <>
        <div className="absolute left-[4%] top-[14%] hidden w-[44%] rotate-[-2deg] sm:block">
          <BrowserFrame src="/shots/work/nexstep.webp" alt="NexStep Europe website" url="nexstep-gilt.vercel.app" />
        </div>
        <div className="absolute left-[4%] top-[6%] w-[80%] sm:left-[28%] sm:top-[7%] sm:w-[56%]">
          <BrowserFrame src="/shots/work/raman.webp" alt="Raman Caterings website" url="ramancatering.vercel.app" />
        </div>
        <PhoneFrame src="/shots/work/raman-m.webp" alt="Raman Caterings on a phone" className="absolute bottom-[5%] right-[4%] w-[min(34%,38cqh)] sm:w-[min(20%,36cqh)]" />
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
          Software studio in India · working with clients worldwide
        </a>
        <h1 className="mx-auto mt-2 sm:mt-5 max-w-4xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--kv-ink)] sm:text-[3.2rem] lg:text-[4rem] text-balance break-words">
          Software your business <span className="text-blue-600">runs on</span>, built and run by us
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Web apps, mobile apps and business systems from the team that builds and runs the Kada platform. A fixed quote before you pay.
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

          <MediaPanel shade="ocean" className="kv-fit-phones aspect-[5/4] sm:aspect-[16/9]">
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

/* ─────────────── What we build ─────────────── */

const M = 'aspect-[4/3]'
const OFFERS: { title: string; desc: string; to: string; media: ReactNode }[] = [
  {
    title: 'Web platforms',
    desc: 'Ordering, booking, portals and dashboards that work well on any phone.',
    to: '/services/web-development',
    media: <SiteShot web={SHOTS.webRestaurant} mobile={SHOTS.mOrderRest} url="order.thekada.in" alt="The Kada ordering website" className={M} />,
  },
  {
    title: 'Mobile apps',
    desc: 'iOS and Android from one codebase, published to both stores for you.',
    to: '/services/mobile-development',
    media: <PhoneShots className={M} shots={[{ src: SHOTS.customerHome, alt: 'The Kada customer app' }, { src: SHOTS.riderLogin, alt: 'Kada Rider app' }, { src: SHOTS.hostDark, alt: 'Kada Stay Host app' }]} />,
  },
  {
    title: 'Business software',
    desc: 'One system in place of spreadsheets, notebooks and WhatsApp groups.',
    to: '/services/enterprise-software',
    media: <PhoneShots shade="sky" className={M} shots={[{ src: SHOTS.hostRooms, alt: 'Hostel manager — rooms' }, { src: SHOTS.hostResidents, alt: 'Hostel manager — residents' }, { src: SHOTS.hostRent, alt: 'Hostel manager — rent' }]} />,
  },
  {
    title: 'SaaS products',
    desc: 'From idea to a paid product, with plans and billing built in.',
    to: '/services/saas-development',
    media: <SiteShot web="/shots/work/sellix.webp" mobile={SHOTS.mSellix} url="sellix.thekada.in" alt="Sellix storefront builder" shade="sky" className={M} />,
  },
  {
    title: 'Automation & AI',
    desc: 'Enquiries become quotes, and repeat work runs on its own.',
    to: '/services/business-automation',
    media: <WebShot src="/shots/work/raman-quote.webp" url="ramancatering.vercel.app/request-quote" alt="Raman Caterings quotation request" shade="dusk" className={M} />,
  },
  {
    title: 'UI/UX & MVPs',
    desc: 'Clickable designs you can test with users before any code.',
    to: '/services/ui-ux-design',
    media: <PhoneShots shade="dusk" className={M} shots={[{ src: SHOTS.hostToday, alt: 'Light mode design' }, { src: SHOTS.hostDark, alt: 'Dark mode design' }, { src: SHOTS.hostLogin, alt: 'Sign-in design' }]} />,
  },
  {
    title: 'Websites & growth',
    desc: 'Sites that load fast and rank, with SEO and ads measured in enquiries.',
    to: '/services/digital-marketing',
    media: <WebShot src="/shots/work/nexstep.webp" url="nexstep-gilt.vercel.app" alt="NexStep Europe website" className={M} />,
  },
  {
    title: 'API integrations',
    desc: 'Payments, maps and messaging connected into one flow.',
    to: '/services/api-integrations',
    media: <WebShot src={SHOTS.webOrder} url="order.thekada.in" alt="The Kada ordering with payments and maps" shade="sky" className={M} />,
  },
]

const cardLink = 'group block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600'

function SectionHeader({ eyebrow, title, link }: { eyebrow: string; title: ReactNode; link?: { to: string; label: string } }) {
  return (
    <FadeIn className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <Eyebrow block>{eyebrow}</Eyebrow>
        <SectionTitle className="mt-4">{title}</SectionTitle>
      </div>
      {link && <TextLink to={link.to}>{link.label}</TextLink>}
    </FadeIn>
  )
}

export function WhatWeBuild() {
  return (
    <HRail
      eyebrow="What we build"
      title={<>Software shaped around <span className="text-blue-600">how you work</span></>}
      link={{ to: '/services', label: 'All services' }}
      label="Services"
      itemClassName="w-[82vw] max-w-[360px] sm:w-[380px] sm:max-w-none"
    >
      {OFFERS.map((o) => (
        <Link key={o.title} to={o.to} className={cardLink}>
          {o.media}
          <h3 className="mt-5 flex items-center gap-2 text-lg font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">
            {o.title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{o.desc}</p>
        </Link>
      ))}
    </HRail>
  )
}

/* ─────────────── Selected work ─────────────── */

const FEATURED = ['task-pilot', 'raman-caterings', 'the-kada', 'kada-dine', 'nexstep-europe', 'kada-stay', 'sellix', 'inspiro-26', 'whichott']

export function SelectedWork() {
  const items = FEATURED.map((slug) => WORK.find((w) => w.slug === slug)).filter((w): w is WorkItem => !!w)
  const stats = [
    { n: String(WORK.length), label: 'Projects built' },
    { n: String(PRODUCTS.length), label: 'Our own products' },
    { n: String(WORK.filter((w) => w.category === 'Client software' || w.category === 'Websites').length), label: 'Client projects' },
    { n: '100%', label: 'Code you own' },
  ]
  return (
    <HRail
      tone="canvas"
      eyebrow="Selected work"
      title="Real software for real businesses"
      link={{ to: '/work', label: `All ${WORK.length} projects` }}
      label="Projects"
      itemClassName="w-[80vw] max-w-[340px] sm:w-[360px] sm:max-w-none"
      footer={
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[var(--kv-line)] bg-[var(--kv-line)] lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-white px-6 py-6">
              <dt className="mt-1 text-sm text-slate-500">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] text-[var(--kv-ink)] sm:text-4xl">{s.n}</dd>
            </div>
          ))}
        </dl>
      }
    >
      {items.map((item) => {
        const to = item.slug in caseStudies ? `/work/${item.slug}` : item.productPage ?? '/work'
        return (
          <Link key={item.slug} to={to} className={cardLink}>
            <WorkShot item={item} className="aspect-[4/3]" />
            <p className="mt-5 text-[13px] font-medium text-slate-500">{item.client ?? item.industry}</p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">{item.name}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{item.description}</p>
          </Link>
        )
      })}
    </HRail>
  )
}

/* ─────────────── Products we run ─────────────── */

export function ProductsWeRun() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader eyebrow="Our products" title={<>We run our own software, <span className="text-blue-600">too</span></>} />
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600">Built by the same team, on the same stack we use for clients. Some are open to everyone, others are in early access.</p>
        <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <li key={p.name}>
              <Link to={p.to} className="group flex h-full flex-col gap-3 rounded-[14px] border border-[var(--kv-line)] bg-white p-4 transition-colors hover:border-blue-300 hover:bg-[var(--kv-band)] sm:flex-row sm:items-center sm:gap-4">
                <img src={p.logo} alt="" width={48} height={48} loading="lazy" className="h-11 w-11 shrink-0 rounded-[12px] object-cover sm:h-12 sm:w-12" />
                <span className="min-w-0">
                  <span className="block font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">{p.name}</span>
                  <span className="block text-[13px] leading-snug text-slate-500 sm:text-sm">{p.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">Try them on your phone</h3>
        <ul className="mt-5 grid gap-3 lg:grid-cols-3">
          {Object.entries(STORE_APPS).map(([slug, a]) => (
            <li key={slug} className="flex flex-col gap-5 rounded-[14px] border border-[var(--kv-line)] bg-[var(--kv-canvas)] p-5">
              <div className="flex items-center gap-4">
                <img src={a.logo} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-[12px] object-cover" />
                <div className="min-w-0">
                  <p className="font-semibold text-[var(--kv-ink)]">{a.name}</p>
                  <p className="text-sm leading-snug text-slate-600">{a.desc}</p>
                </div>
              </div>
              <AppDownload app={slug} className="mt-auto" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
