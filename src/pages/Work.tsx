import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import { breadcrumbLd } from '../lib/schema'
import { caseStudies } from '../data/caseStudies'
import { productPages } from '../data/productPages'
import { live } from '../data/liveLinks'
import { WORK, WORK_CATEGORIES, type WorkCategory, type WorkItem } from '../data/work'
import { PageIntro, Band, SplitFeature, DarkCTA, FadeIn } from '../components/site/kit'
import { SiteShot, WorkShot, workShowcaseShade } from '../components/site/media'

const hasCaseStudy = (slug: string) => slug in caseStudies

/** Feature names for products that only have a logo panel. */
const pointsFor = (slug: string) =>
  (caseStudies[slug]?.features ?? productPages[slug]?.features ?? []).map((f) => f.title)

const BLURBS: Record<WorkCategory, string> = {
  'Client software': 'Systems built for clients, each with its own back end and admin.',
  'Kada platform': 'Products we build and run ourselves.',
  Products: 'Apps, games and tools from our team.',
  Websites: 'Business and brand websites for clients.',
}

/** Column counts that avoid one lonely card on the last row. */
const GRID: Record<number, string> = { 4: 'lg:grid-cols-2', 7: 'lg:grid-cols-4' }

function WorkCard({ item, i }: { item: WorkItem; i: number }) {
  const caseStudy = hasCaseStudy(item.slug) ? `/work/${item.slug}` : undefined
  const liveUrl = live(item.liveUrl)
  const primary = caseStudy ?? item.productPage ?? liveUrl
  const visual = <WorkShot item={{ ...item, points: pointsFor(item.slug) }} className="aspect-[4/3]" />
  const linkCls = 'inline-flex min-h-[44px] items-center gap-1 hover:text-blue-600'
  return (
    <FadeIn delay={(i % 3) * 0.05} className="min-w-0">
      <article className="flex h-full flex-col">
        {primary && !primary.startsWith('http') ? (
          <Link to={primary} aria-label={item.name} className="block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">{visual}</Link>
        ) : primary ? (
          <a href={primary} target="_blank" rel="noopener noreferrer" aria-label={item.name} className="block rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">{visual}</a>
        ) : visual}
        <p className="mt-5 text-[13px] font-medium text-slate-500">{item.client ?? item.industry} · {item.type}</p>
        <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold text-[var(--kv-ink)]">
          {item.logo && <img src={item.logo} alt="" width={24} height={24} loading="lazy" className="h-6 w-6 shrink-0 rounded-[6px] object-cover" />}
          {item.name}
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{item.description}</p>
        <div className="mt-auto flex flex-wrap gap-x-5 pt-1 text-sm font-semibold text-[var(--kv-ink)]">
          {caseStudy && <Link to={caseStudy} className={linkCls}>Case study <ArrowRight className="h-4 w-4" /></Link>}
          {item.productPage && <Link to={item.productPage} className={linkCls}>Product <ArrowRight className="h-4 w-4" /></Link>}
          {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-slate-500`}>Live site <ArrowUpRight className="h-4 w-4" /></a>}
        </div>
      </article>
    </FadeIn>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<'All' | WorkCategory>('All')
  const featured = caseStudies['task-pilot']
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

      {featured && featured.shots?.web && (
        <Band tone="band">
          <SplitFeature
            eyebrow={`Featured · ${featured.client}`}
            title={`${featured.name}: a construction firm, run from one system`}
            body={<p>Projects, tasks, attendance, site diaries and team chat in one system — managers on the web, crews on the Flutter app.</p>}
            actions={[{ label: 'Read the case study', to: `/work/${featured.slug}` }, { label: 'Start a similar project', to: '/start-project' }]}
            media={<SiteShot web={featured.shots.web[0]} mobile={featured.shots.mobile} url="kurickaldevelopers.vercel.app" alt="Kurickal Developers public website" shade={workShowcaseShade(featured.slug)} />}
          />
        </Band>
      )}

      <section className="sticky top-[72px] z-30 border-y border-[var(--kv-line)] bg-[var(--kv-canvas)]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1200px] gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none] touch-pan-x-scroll">
          {(['All', ...WORK_CATEGORIES] as const).map((c) => {
            const active = filter === c
            const count = c === 'All' ? WORK.length : WORK.filter((w) => w.category === c).length
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={`min-h-[42px] shrink-0 rounded-[6px] border px-4 py-2 text-sm font-semibold transition-colors touch-manipulation active:scale-[0.98] ${
                  active ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white shadow-xs' : 'border-[var(--kv-line)] bg-white text-[var(--kv-ink)] hover:border-[var(--kv-ink)]'
                }`}
              >
                {c} <span className={active ? 'text-white/60' : 'text-slate-400'}>{count}</span>
              </button>
            )
          })}
        </div>
      </section>

      {groups.map((cat, gi) => {
        const items = WORK.filter((w) => w.category === cat)
        return (
          <section key={cat} id={cat.toLowerCase().replace(/\s+/g, '-')} className={`py-14 sm:py-20 ${gi % 2 ? 'bg-white' : 'bg-[var(--kv-canvas)]'}`}>
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
              <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)] sm:text-[1.75rem]">{cat} <span className="text-slate-400">{items.length}</span></h2>
                <p className="text-[15px] text-slate-600">{BLURBS[cat]}</p>
              </div>
              <div className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${GRID[items.length] ?? 'lg:grid-cols-3'}`}>
                {items.map((item, i) => <WorkCard key={item.slug} item={item} i={i} />)}
              </div>
            </div>
          </section>
        )
      })}

      <DarkCTA title={<>Have something <span className="text-blue-400">you want built?</span></>} subtitle="A website, an MVP, a custom system or a mobile app — tell us what it needs to do." />
    </main>
  )
}
