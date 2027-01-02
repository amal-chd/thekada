import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import { breadcrumbLd } from '../lib/schema'
import { caseStudies } from '../data/caseStudies'
import { productPages } from '../data/productPages'
import { live } from '../data/liveLinks'
import { WORK, WORK_CATEGORIES, type WorkCategory, type WorkItem } from '../data/work'
import { PageIntro, SplitFeature, DarkCTA, FadeIn, ThumbContext } from '../components/site/kit'
import { SiteShot, WorkShot, workShowcaseShade } from '../components/site/media'

/** Opens its group at full width, in place of a card. */
const FEATURED = 'task-pilot'

const hasCaseStudy = (slug: string) => slug in caseStudies

/** Feature names for products that only have a logo panel. */
const pointsFor = (slug: string) =>
  (caseStudies[slug]?.features ?? productPages[slug]?.extras.items ?? []).map((f) => f.title)

const BLURBS: Record<WorkCategory, string> = {
  'Client software': 'Systems built for clients, each with its own back end and admin.',
  'Kada platform': 'Products we build and run ourselves.',
  Products: 'Apps, games and tools from our team.',
  Websites: 'Business and brand websites for clients.',
}

/** Widths on a 12-column grid that fill every row, whatever the number of projects. */
const SPANS: Record<number, string[]> = {
  5: ['lg:col-span-6', 'lg:col-span-6'],
  7: ['lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3'],
}

/** Phones show two small cards a row; an odd group opens with a full-width one. */
function WorkCard({ item, lead, span }: { item: WorkItem; lead: boolean; span: string }) {
  const caseStudy = hasCaseStudy(item.slug) ? `/work/${item.slug}` : undefined
  const liveUrl = live(item.liveUrl)
  const primary = caseStudy ?? item.productPage ?? liveUrl
  // "Raman Caterings, Kakkanad" under "Raman Caterings" says nothing new.
  const who = item.client && !item.client.startsWith(item.name) ? item.client : item.industry
  const visual = (
    <ThumbContext value={!lead}>
      <WorkShot item={{ ...item, points: pointsFor(item.slug) }} className={lead ? 'aspect-[4/3] sm:max-lg:aspect-[2/1]' : 'aspect-[4/3]'} />
    </ThumbContext>
  )
  const linkCls = 'inline-flex min-h-[2.75rem] items-center gap-1 hover:text-blue-600'
  const ring = 'block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600'
  const inside = primary && !primary.startsWith('http')
  return (
    <FadeIn className={`min-w-0 ${lead ? 'col-span-2' : ''} ${span}`}>
      <article className="flex h-full flex-col">
        {inside ? <Link to={primary} aria-label={item.name} className={ring}>{visual}</Link>
          : primary ? <a href={primary} target="_blank" rel="noopener noreferrer" aria-label={item.name} className={ring}>{visual}</a>
            : visual}
        <h3 className="mt-3 flex items-center gap-2 text-base font-semibold leading-snug text-[var(--kv-ink)] sm:mt-5 sm:text-lg">
          {item.logo && <img src={item.logo} alt="" width={24} height={24} loading="lazy" className="h-5 w-5 shrink-0 rounded-[6px] object-cover sm:h-6 sm:w-6" />}
          {item.name}
        </h3>
        <p className="mt-0.5 text-[0.8125rem] leading-snug text-slate-500 sm:mt-1 sm:text-sm"><span className={lead ? '' : 'max-sm:hidden'}>{who} · </span>{item.type}</p>
        <p className={`mt-2 text-[0.9375rem] leading-relaxed text-slate-600 ${lead ? '' : 'max-sm:hidden'}`}>{item.description}</p>
        {primary && (
          <div className={`mt-auto flex flex-wrap gap-x-5 pt-1 text-sm font-semibold text-[var(--kv-ink)] ${lead ? '' : 'max-sm:hidden'}`}>
            {caseStudy && <Link to={caseStudy} className={linkCls}>Case study <ArrowRight className="h-4 w-4" /></Link>}
            {item.productPage && <Link to={item.productPage} className={linkCls}>Product <ArrowRight className="h-4 w-4" /></Link>}
            {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-slate-500`}>Live site <ArrowUpRight className="h-4 w-4" /></a>}
          </div>
        )}
      </article>
    </FadeIn>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<'All' | WorkCategory>('All')
  const featured = caseStudies[FEATURED]
  const groups = WORK_CATEGORIES.filter((c) => filter === 'All' || filter === c)

  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Our Work — Client Projects, Products & Websites"
        description="Client software, websites and our own products: construction management, catering quotes, event platforms, food ordering and restaurant POS."
        path="/work"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ])}
      />
      <PageIntro
        eyebrow="Our work"
        title={<>Software and sites <span className="text-blue-600">people actually use</span></>}
        subtitle="Client systems, our own products and websites — all designed and built by our team."
        actions={[{ label: 'Start a project', to: '/start-project' }, { label: 'Explore services', to: '/services' }]}
      />

      <section className="kv-under-head sticky z-30 border-y border-[var(--kv-line)] bg-[var(--kv-canvas)]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[75rem] gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none] touch-pan-x-scroll">
          {(['All', ...WORK_CATEGORIES] as const).map((c) => {
            const active = filter === c
            const count = c === 'All' ? WORK.length : WORK.filter((w) => w.category === c).length
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={`min-h-[2.625rem] shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors touch-manipulation active:scale-[0.98] ${
                  active ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white shadow-xs' : 'border-[var(--kv-line)] bg-white text-[var(--kv-ink)] hover:border-[var(--kv-ink)]'
                }`}
              >
                {c} <span className={active ? 'text-white/75' : 'text-slate-500'}>{count}</span>
              </button>
            )
          })}
        </div>
      </section>

      {groups.map((cat, gi) => {
        const all = WORK.filter((w) => w.category === cat)
        const opens = !!featured?.shots?.web && all.some((w) => w.slug === FEATURED)
        const items = opens ? all.filter((w) => w.slug !== FEATURED) : all
        const spans = SPANS[items.length] ?? []
        return (
          <section key={cat} id={cat.toLowerCase().replace(/\s+/g, '-')} className={`py-12 sm:py-20 ${gi % 2 ? 'bg-white' : 'bg-[var(--kv-canvas)]'}`}>
            <div className="kv-gutter mx-auto w-full max-w-[75rem]">
              <div className="mb-7 flex flex-col gap-1 sm:mb-10 sm:gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)] sm:text-[1.75rem]">{cat} <span className="text-slate-500">{all.length}</span></h2>
                <p className="text-[0.9375rem] text-slate-600">{BLURBS[cat]}</p>
              </div>
              {opens && featured.shots?.web && (
                <div className="mb-12 sm:mb-20">
                  <SplitFeature
                    eyebrow={featured.client ?? 'Featured'}
                    title={`${featured.name}: a construction firm, run from one system`}
                    body={<p>Projects, tasks, attendance, site diaries and team chat in one system — managers on the web, crews on the Flutter app.</p>}
                    actions={[{ label: 'Read the case study', to: `/work/${featured.slug}` }, { label: 'Start a similar project', to: '/start-project' }]}
                    media={<SiteShot web={featured.shots.web[0]} mobile={featured.shots.mobile} url="kurickaldevelopers.vercel.app" alt="Kurickal Developers public website" shade={workShowcaseShade(featured.slug)} />}
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-12">
                {items.map((item, i) => <WorkCard key={item.slug} item={item} lead={i === 0 && items.length % 2 === 1} span={spans[i] ?? 'lg:col-span-4'} />)}
              </div>
            </div>
          </section>
        )
      })}

      <DarkCTA title={<>Have something <span className="text-white/70">you want built?</span></>} subtitle="A website, an MVP, a custom system or a mobile app — tell us what it needs to do." />
    </main>
  )
}
