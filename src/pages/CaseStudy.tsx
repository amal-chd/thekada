import type { CSSProperties } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import { live } from '../data/liveLinks'
import AppDownload from '../components/shared/AppDownload'
import Seo, { SITE_URL } from '../components/Seo'
import { breadcrumbLd } from '../lib/schema'
import { metaDescription } from '../lib/seoText'
import { PageIntro, Band, Container, Swipe, SectionTitle, CardGrid, DarkCTA, FadeIn, SectionHead } from '../components/site/kit'
import { ProductShot, SiteShot, WebShot, workShowcaseShade } from '../components/site/media'

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  if (!slug || !caseStudies[slug]) return <Navigate to="/work" replace />

  const study = caseStudies[slug]
  // Client work first, then our own products.
  const others = Object.values(caseStudies)
    .filter((c) => c.slug !== slug)
    .sort((a, b) => Number(!!b.client) - Number(!!a.client))
    .slice(0, 3)
  const liveUrl = live(study.liveUrl)
  const kind = study.type.replace(/^(Client project|Product) · /, '')
  const seoTitle = `${study.name} case study: ${kind}`
  const host = (study.liveUrl ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '')
  const heroShot = study.shots?.web?.[0]
    ? <SiteShot web={study.shots.web[0]} mobile={study.shots.mobile} url={host} alt={`${study.name} — real screenshot`} shade={workShowcaseShade(study.slug)} className="aspect-square sm:aspect-[16/9]" />
    : <ProductShot slug={study.slug} name={study.name} logo={study.logo} points={study.features.map((f) => f.title)} className="aspect-square sm:aspect-[16/9]" />
  const gallery = study.shots?.web?.slice(1) ?? []

  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title={seoTitle}
        description={metaDescription(study.objective)}
        type="article"
        path={`/work/${study.slug}`}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: seoTitle,
            description: study.objective,
            publisher: { '@type': 'Organization', name: 'KadaVerse', url: SITE_URL },
          },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: study.name, path: `/work/${study.slug}` },
          ]),
        ]}
      />
      <PageIntro
        eyebrow={<>{study.client ? `Client: ${study.client}` : 'Case study'} · {study.industry}</>}
        title={study.name}
        subtitle={study.objective}
        actions={[
          { label: 'Start a similar project', to: '/start-project' },
          ...(liveUrl ? [{ label: 'Visit live site', to: liveUrl }] : study.productLink ? [{ label: 'View the product', to: study.productLink }] : [{ label: 'All our work', to: '/work' }]),
        ]}
      >
        <AppDownload app={study.slug} className="mt-7" />
        <div className="kv-lift mt-12 sm:mt-16" style={{ '--d': '200ms' } as CSSProperties}>{heroShot}</div>
      </PageIntro>

      {/* Fact strip */}
      <section className="border-b border-[var(--kv-line)] bg-white">
        <Container className="grid grid-cols-1 divide-y divide-[var(--kv-line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { k: study.client ? 'Client' : 'Industry', v: study.client ?? study.industry },
            { k: 'What we built', v: kind },
            { k: 'Stack', v: study.technology.slice(0, 3).join(' · ') },
          ].map((f) => (
            <div key={f.k} className="flex justify-between gap-6 py-4 sm:block sm:px-6 sm:py-6 first:sm:pl-0">
              <p className="shrink-0 text-[0.9375rem] text-slate-500">{f.k}</p>
              <p className="text-right text-[0.9375rem] font-semibold text-[var(--kv-ink)] sm:mt-1.5 sm:text-left sm:text-base">{f.v}</p>
            </div>
          ))}
        </Container>
      </section>

      <Band tone="canvas">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">The challenge</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed">{study.challenge}</p>
          </FadeIn>
          <FadeIn className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">What we built</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed">{study.solution}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {study.technology.map((t) => (
                <span key={t} className="rounded-full border border-[var(--kv-line)] bg-white px-3 py-1 text-sm font-medium text-slate-700">{t}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </Band>

      {gallery.length > 0 && (
        <Band tone="white">
          <SectionHead title="A closer look" />
          <div className={`grid gap-6 ${gallery.length + (study.productLink ? 1 : 0) > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-3xl'}`}>
            {gallery.map((g) => (
              <WebShot key={g} src={g} url={host} alt={`${study.name} — another screen`} shade="sky" />
            ))}
            {study.productLink && (
              <Link to={study.productLink} className="group flex flex-col justify-center rounded-[20px] border border-[var(--kv-line)] bg-[var(--kv-band)] p-7 transition-colors hover:border-[var(--kv-ink)]/40 sm:rounded-[24px] sm:p-10">
                <p className="text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">See {study.name} as a product</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">Product page <ArrowRight className="h-4 w-4" /></span>
              </Link>
            )}
          </div>
        </Band>
      )}

      <Band tone="band">
        <SectionHead title="Key capabilities" />
        <CardGrid cards={study.features.map((f) => ({ title: f.title, desc: f.description }))} />
      </Band>

      {others.length > 0 && (
        <Band tone="canvas">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <SectionTitle>More of our work</SectionTitle>
            <Link to="/work" className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-blue-600 sm:self-auto hover:underline sm:text-[var(--kv-ink)] sm:hover:text-blue-600">
              All work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <Swipe label="More of our work">
            {others.map((c) => (
              <Link key={c.slug} to={`/work/${c.slug}`} className="group block">
                <div className="transition-transform duration-300 group-hover:-translate-y-1">
                  {c.shots?.web?.[0]
                    ? <WebShot src={c.shots.web[0]} url={(c.liveUrl ?? '').replace(/^https?:\/\//, '')} alt={c.name} shade={workShowcaseShade(c.slug)} className="aspect-[4/3]" />
                    : <ProductShot slug={c.slug} name={c.name} logo={c.logo} points={c.features.map((f) => f.title)} className="aspect-[4/3]" />}
                </div>
                <p className="mt-4 text-[0.8125rem] font-medium text-slate-500">{c.client ?? c.industry}</p>
                <p className="mt-1 text-lg font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">{c.name}</p>
              </Link>
            ))}
          </Swipe>
        </Band>
      )}

      <DarkCTA title={<>Want something <span className="text-white/70">like {study.name}?</span></>} subtitle="Tell us what you’re building. We’ll reply within one working day with questions or a first estimate." primary={{ label: 'Start a project', to: `/start-project?from=work-${slug}` }} />
    </main>
  )
}
