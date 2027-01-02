import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { type FAQItem } from '../shared/FAQ'
import AppDownload from '../shared/AppDownload'
import Seo, { SITE_URL } from '../Seo'
import { breadcrumbLd, faqLd } from '../../lib/schema'
import { metaDescription } from '../../lib/seoText'
import { heading } from '../../lib/heading'
import { live } from '../../data/liveLinks'
import { STORE_APPS } from '../../data/storeLinks'
import { PRODUCTS } from '../../data/agency'
import { PRODUCT_LOOKS } from '../../data/productVisuals'
import { PRODUCT_POSTERS } from '../../data/campaigns'
import { Band, Container, SectionHead, SectionTitle, FaqList, DarkCTA, FadeIn, Btn, PhoneFrame } from '../site/kit'
import ProductMedia, { stageStyle, type ProductVisual } from '../site/ProductMedia'
import { RiseText } from '../site/motion'
import { useMedia, useNear, usePassed } from '../site/hooks'
import ActionBar from '../site/ActionBar'
import HRail from '../site/HRail'
import PosterRail from '../site/PosterRail'

type IconType = ComponentType<{ size?: number; color?: string; className?: string }>

export type Plan = {
  name: string
  /** ₹ a month, billed monthly. null shows "By quote", 0 shows "Free". */
  monthly: number | null
  /** ₹ a month when billed yearly. */
  annual: number | null
  /** The yearly bill, shown under the price. */
  yearly?: number
  /** Shown instead of a price, e.g. when it is only sold in the app. */
  priceLabel?: string
  note: string
  features: string[]
  popular?: boolean
}

export type ProductConfig = {
  slug: string
  name: string
  /** What it is, in a few words: "Construction management". */
  kind: string
  /** schema.org applicationCategory. */
  category?: string
  title: { pre: string; accent: string }
  subtitle: string
  /** `fallback` replaces the button while `href` is listed as offline in data/liveLinks. */
  primaryCta: { label: string; to?: string; href?: string; fallback?: { label: string; href: string } }
  secondaryCta: { label: string; to: string }
  /** One line under the buttons: trial terms, price, availability. */
  ctaNote?: string
  facts: { value: string; label: string }[]
  /** The main jobs, each shown with its own screen. */
  chapters: { eyebrow: string; title: string; body: string; points: string[]; visual: ProductVisual }[]
  /** An extra swipe rail of phone screens, e.g. store themes. */
  gallery?: { eyebrow: string; title: string; subtitle: string; items: { src: string; label: string }[] }
  steps: { title: string; items: { title: string; desc: string }[] }
  extras: { title: string; items: { Icon: IconType; title: string; desc: string }[] }
  audiences?: { title: string; items: { label: string; desc: string }[] }
  pricing?: { title: string; subtitle: string; plans: Plan[]; footnote?: string; cta?: { label: string; href: string } }
  faqs: FAQItem[]
  ctaTitle: string
  ctaSub: string
  /** Other products to point at, by slug. */
  related: string[]
  seo?: { title?: string; description?: string }
}

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

function Marker({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-slate-600">
      <span aria-hidden className="h-2.5 w-2.5 rounded-[3px]" style={{ background: accent }} />{children}
    </p>
  )
}

/** Section links that stay under the site header while the page scrolls (tablet and up). */
function SectionNav({ logo, name, links, cta }: { logo?: string; name: string; links: { id: string; label: string }[]; cta: { label: string; to: string } }) {
  const [current, setCurrent] = useState('')
  const ids = links.map((l) => l.id).join()
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id) }),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.split(',').forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [ids])
  return (
    <div className="kv-under-head sticky z-40 hidden border-y border-[var(--kv-line)] bg-white md:block">
      <Container className="flex h-14 items-center gap-6">
        <a href="#top" className="flex h-full shrink-0 items-center gap-2 text-sm font-semibold text-[var(--kv-ink)]">
          {logo && <img src={logo} alt="" width={24} height={24} className="h-6 w-6 rounded-[6px]" />}{name}
        </a>
        <nav aria-label={`${name} page`} className="mx-auto flex h-full items-center gap-1">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={current === l.id ? 'true' : undefined}
              className={`flex h-full items-center border-b-2 px-3 text-sm font-medium transition-colors ${current === l.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-600 hover:text-[var(--kv-ink)]'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Btn to={cta.to} size="sm" className="shrink-0">{cta.label}</Btn>
      </Container>
    </div>
  )
}

/**
 * The main jobs, one after another. The picture stays put while the chapters pass: beside
 * it on wide screens, beneath it on phones. Each chapter's screen wipes over the last.
 */
function Story({ chapters, accent }: { chapters: ProductConfig['chapters']; accent: string }) {
  const list = useRef<HTMLDivElement>(null)
  const beside = useMedia('(min-width: 1024px)')
  const current = usePassed(list, beside ? 0.5 : 0.72)
  const near = useNear(list)
  return (
    <div className="md:[--sub:56px] lg:grid lg:grid-cols-12 lg:gap-16" style={{ '--pin-accent': accent } as CSSProperties}>
      <div className="kv-pin-col lg:order-2 lg:col-span-7">
        <div className="kv-pin-stage">
          <div className="kv-pin-frame">
            {chapters.map((c, i) => (
              <div key={c.title} className="kv-wipe" data-on={i <= current} aria-hidden={i !== current}>
                <ProductMedia visual={c.visual} accent={accent} eager={near && i <= current + 1} className="h-full" />
              </div>
            ))}
          </div>
          <div aria-hidden className="kv-pin-steps">{chapters.map((c, i) => <span key={c.title} data-on={i <= current} />)}</div>
        </div>
      </div>
      <div ref={list} className="kv-pin-list lg:order-1 lg:col-span-5">
        {chapters.map((c, i) => (
          <article key={c.title} className={`flex flex-col max-lg:pb-14 lg:min-h-[78svh] lg:justify-center lg:transition-opacity lg:duration-500 ${i === current ? '' : 'lg:opacity-60'}`}>
            <Marker accent={accent}>{c.eyebrow}</Marker>
            <SectionTitle as="h3" className="mt-4 lg:!text-[2.75rem]">{heading(c.title)}</SectionTitle>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg sm:leading-relaxed">{c.body}</p>
            <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3 text-base leading-snug text-[var(--kv-ink)]">
                  <Check className="mt-0.5 h-[18px] w-[18px] shrink-0" style={{ color: accent }} aria-hidden />{p}
                </li>
              ))}
            </ul>
            <div className="kv-pin-own mt-9"><ProductMedia visual={c.visual} accent={accent} /></div>
          </article>
        ))}
      </div>
    </div>
  )
}

function Plans({ pricing, primary }: { pricing: NonNullable<ProductConfig['pricing']>; primary: { label: string; to: string } }) {
  const [annual, setAnnual] = useState(true)
  const { plans } = pricing
  const hasYearly = plans.some((p) => p.annual !== p.monthly)
  const cta = pricing.cta && live(pricing.cta.href) ? { label: pricing.cta.label, to: pricing.cta.href } : primary
  const cols = plans.length === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : plans.length === 3 ? 'lg:grid-cols-3' : 'max-w-[53.75rem] md:grid-cols-2'
  return (
    <>
      <SectionHead title={heading(pricing.title)} subtitle={pricing.subtitle} className="!mb-8" />
      {hasYearly && (
        <div className="mb-8 flex">
          <div className="inline-flex rounded-full border border-[var(--kv-line)] bg-white p-1">
            {[{ k: false, l: 'Monthly' }, { k: true, l: 'Yearly' }].map((o) => (
              <button
                key={o.l}
                type="button"
                onClick={() => setAnnual(o.k)}
                aria-pressed={annual === o.k}
                className={`min-h-[2.5rem] rounded-full px-5 py-2 text-sm font-semibold transition-colors touch-manipulation ${annual === o.k ? 'bg-[var(--kv-ink)] text-white' : 'text-[var(--kv-ink)] hover:text-blue-600'}`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={`grid grid-cols-1 gap-4 ${cols}`}>
        {plans.map((t) => {
          const price = annual ? t.annual : t.monthly
          const label = t.priceLabel ?? (price === null ? 'By quote' : price === 0 ? 'Free' : inr(price))
          return (
            <div key={t.name} className={`flex flex-col rounded-[16px] border bg-white p-6 sm:p-7 ${t.popular ? 'border-blue-600 ring-1 ring-blue-600' : 'border-[var(--kv-line)]'}`}>
              <div className="flex min-h-[1.5rem] items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-[var(--kv-ink)]">{t.name}</h3>
                {t.popular && <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white">Suggested</span>}
              </div>
              <p className="mt-4 text-[2rem] font-semibold leading-none tracking-tight text-[var(--kv-ink)]">
                {label}{!t.priceLabel && !!price && <span className="text-base font-medium text-slate-500"> a month</span>}
              </p>
              {hasYearly && <p className="mt-2 min-h-[1.25rem] text-sm text-slate-500">{annual && t.yearly ? `${inr(t.yearly)} paid once a year` : price ? 'Paid monthly' : ''}</p>}
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-600">{t.note}</p>
              <ul className="mt-5 space-y-2.5 border-t border-[var(--kv-line)] pt-5">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm leading-snug text-slate-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden />{f}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      {pricing.footnote && <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-500">{pricing.footnote}</p>}
      <div className="mt-8"><Btn to={cta.to} variant="dark" size="lg">{cta.label}</Btn></div>
    </>
  )
}

export default function ProductLayout({ config }: { config: ProductConfig }) {
  const { pathname } = useLocation()
  const { slug, name, primaryCta, pricing, audiences, gallery } = config
  const { accent, ink, field, light, hero } = PRODUCT_LOOKS[slug]
  const logo = PRODUCTS.find((p) => p.to === `/products/${slug}`)?.logo
  const title = config.seo?.title ?? `${name}: ${config.kind}`
  const description = config.seo?.description ?? metaDescription(config.subtitle)
  const primary = live(primaryCta.href)
    ? { label: primaryCta.label, to: primaryCta.href! }
    : primaryCta.fallback
      ? { label: primaryCta.fallback.label, to: primaryCta.fallback.href }
      : { label: primaryCta.label, to: primaryCta.to ?? '/contact' }
  const app = STORE_APPS[slug]
  // When the main button is just the Google Play link, the badges replace it.
  const badgesOnly = !!app && primary.to === app.playStore
  const related = config.related.map((r) => PRODUCTS.find((p) => p.to === `/products/${r}`)).filter((p) => !!p)
  const links = [
    { id: 'features', label: 'Features' },
    { id: 'how', label: 'How it works' },
    ...(pricing ? [{ id: 'pricing', label: 'Pricing' }] : []),
    { id: 'faq', label: 'Questions' },
  ]
  // Phone-first products sit beside the copy; dashboards need the full width below it.
  const wide = !!hero.web

  const text = light ? 'text-[var(--kv-ink)]' : 'text-white'
  const soft = light ? 'text-[var(--kv-ink)]/80' : 'text-white/95'
  const side = wide ? 'justify-center' : 'justify-center lg:justify-start'
  const badges = light ? 'dark' : 'light'
  const enter = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

  const intro = (
    <>
      <div className={`kv-enter flex items-center gap-3 ${side}`}>
        {logo && <img src={logo} alt="" width={48} height={48} className="h-12 w-12 rounded-[12px] bg-white object-cover" />}
        <p className="text-left leading-tight">
          <span className={`block text-lg font-semibold ${text}`}>{name}</span>
          <span className={`block text-sm ${soft}`}>{config.kind}</span>
        </p>
      </div>
      <h1 className={`mt-5 text-[2.6rem] sm:mt-7 font-semibold leading-[1] tracking-[-0.045em] text-balance break-words sm:text-[3.75rem] ${text} ${wide ? 'mx-auto max-w-5xl lg:text-[5.25rem]' : 'lg:text-[4.25rem]'}`}>
        <RiseText>{config.title.pre} <span className={light ? 'text-[var(--kv-ink)]/65' : 'text-white/70'}>{heading(config.title.accent, config.title.pre)}</span></RiseText>
      </h1>
      <p className={`kv-enter mt-5 text-base leading-relaxed sm:mt-6 text-pretty sm:text-xl sm:leading-relaxed ${soft} ${wide ? 'mx-auto max-w-2xl' : 'mx-auto max-w-xl lg:mx-0'}`} style={enter(260)}>{config.subtitle}</p>
      <div className={`kv-enter mt-6 flex flex-wrap gap-2.5 max-sm:[&>a]:!px-4 sm:mt-8 sm:gap-3 ${side}`} style={enter(340)}>
        {!badgesOnly && <Btn to={primary.to} size="lg" variant={light ? 'dark' : 'white'}>{primary.label}</Btn>}
        {badgesOnly && <AppDownload app={slug} theme={badges} className="justify-center lg:justify-start" />}
        <Btn to={config.secondaryCta.to} variant={light ? 'outline' : 'outline-light'} size="lg">{config.secondaryCta.label}</Btn>
      </div>
      {config.ctaNote && <p className={`kv-enter mt-4 text-sm ${soft}`} style={enter(400)}>{config.ctaNote}</p>}
      {app && !badgesOnly && <div className="kv-enter" style={enter(440)}><AppDownload app={slug} theme={badges} className={`mt-5 ${side}`} /></div>}
    </>
  )

  return (
    <main id="top" className="bg-white">
      <Seo
        title={title}
        description={description}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name,
            applicationCategory: config.category ?? 'BusinessApplication',
            description,
            operatingSystem: 'Web, Android, iOS',
            publisher: { '@type': 'Organization', name: 'KadaVerse', url: SITE_URL },
          },
          faqLd(config.faqs),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/work#products' },
            { name, path: pathname },
          ]),
        ]}
      />

      <section className="kv-hero kv-field overflow-clip pt-[84px] sm:pt-[136px]" style={{ '--field': field, '--glow': '78%', ...(light && { '--shade': '#fff' }) } as CSSProperties}>
        <Container>
          {wide ? (
            <div className="text-center">
              {intro}
              <div className="kv-lift mx-auto mt-10 max-w-[70rem] text-left sm:mt-14" style={enter(200)}>
                <ProductMedia bare eager hero visual={hero} accent={accent} className="relative -mx-5 aspect-[4/5] sm:mx-0 sm:aspect-[16/10]" />
              </div>
            </div>
          ) : (
            <div className="kv-hero-split grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              <div className="text-center lg:col-span-6 lg:pb-16 lg:text-left">{intro}</div>
              <div className="kv-lift min-w-0 lg:col-span-6 lg:self-end" style={enter(200)}>
                <ProductMedia bare eager hero visual={hero} accent={accent} className="relative -mx-5 aspect-[4/5] sm:mx-0 sm:aspect-[4/3] lg:aspect-auto lg:h-[min(43.75rem,calc(100svh-150px))] lg:min-h-[33.75rem]" />
              </div>
            </div>
          )}
        </Container>
      </section>

      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-12 sm:py-16 lg:grid-cols-4">
          {config.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-[0.9375rem] leading-snug text-slate-600">{f.label}</dt>
              <dd className="text-xl font-semibold leading-tight tracking-[-0.03em] sm:text-[1.75rem]" style={{ color: ink }}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <SectionNav logo={logo} name={name} links={links} cta={badgesOnly ? { label: 'Get the app', to: primary.to } : primary} />

      <ActionBar title={name} note={config.kind} logo={logo} action={badgesOnly ? { label: 'Get the app', to: primary.to } : primary} until="start" />

      <Band tone="white" id="features" className="scroll-mt-32">
        <h2 className="sr-only">What {name} does</h2>
        <Story chapters={config.chapters} accent={accent} />
      </Band>

      {gallery && (
        <HRail eyebrow={gallery.eyebrow} title={heading(gallery.title)} subtitle={gallery.subtitle} tone="band" label={gallery.title} itemClassName="w-[62vw] max-w-[15.625rem] sm:w-[15.625rem]">
          {gallery.items.map((g) => (
            <figure key={g.src}>
              <div className="rounded-[18px] px-[14%] pt-[12%] overflow-hidden aspect-[3/5]" style={stageStyle(accent)}>
                <PhoneFrame src={g.src} alt={g.label} className="w-full" />
              </div>
              <figcaption className="mt-3 text-sm font-medium text-slate-700">{g.label}</figcaption>
            </figure>
          ))}
        </HRail>
      )}

      <Band tone={gallery ? 'white' : 'band'} id="how" className="scroll-mt-32">
        <FadeIn className="max-w-2xl"><SectionTitle>{heading(config.steps.title)}</SectionTitle></FadeIn>
        <ol className={`mt-10 grid gap-x-8 gap-y-9 sm:mt-14 sm:grid-cols-2 ${config.steps.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {config.steps.items.map((step, i) => (
            <li key={step.title} className="border-t border-[var(--kv-ink)]/20 pt-5">
              <span className="text-sm font-semibold" style={{ color: ink }}>{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-[var(--kv-ink)]">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone={gallery ? 'band' : 'white'}>
        <FadeIn className="max-w-2xl"><SectionTitle>{heading(config.extras.title)}</SectionTitle></FadeIn>
        <ul className="mt-10 grid gap-x-10 gap-y-9 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {config.extras.items.map(({ Icon, title: t, desc }) => (
            <li key={t} className="flex gap-4">
              <span className="mt-0.5 shrink-0" style={{ color: ink }}><Icon size={22} /></span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold leading-snug text-[var(--kv-ink)]">{t}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate-600">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
        {audiences && (
          <div className="mt-14 border-t border-[var(--kv-line)] pt-10 sm:mt-20 sm:pt-12">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)] sm:text-2xl">{heading(audiences.title)}</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.items.map((a) => (
                <div key={a.label}>
                  <dt className="text-[0.9375rem] font-semibold text-[var(--kv-ink)]">{a.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600">{a.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Band>

      {pricing && <Band tone="canvas" id="pricing" className="scroll-mt-32"><Plans pricing={pricing} primary={primary} /></Band>}

      {PRODUCT_POSTERS[slug] && (
        <PosterRail tone="white" posters={PRODUCT_POSTERS[slug]} eyebrow="From our feed" title={`${name}, in everyday moments`} subtitle="The small, daily problems this product is built to fix." />
      )}

      <Band tone={PRODUCT_POSTERS[slug] ? 'band' : 'white'} id="faq" className="scroll-mt-32">
        <FaqList items={config.faqs} title={`Questions about ${name}`} eyebrow="Questions" />
      </Band>

      {related.length > 0 && (
        <Band tone="white" className="!py-14 sm:!py-16">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)] sm:text-2xl">More from KadaVerse</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {related.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="group flex h-full items-center gap-4 rounded-[14px] border border-[var(--kv-line)] p-4 transition-colors hover:border-[var(--kv-ink)]/40">
                  <img src={p.logo} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0 rounded-[11px] object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-[var(--kv-ink)]">{p.name}</span>
                    <span className="block text-sm text-slate-600">{p.desc}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Band>
      )}

      <DarkCTA
        id="start"
        title={config.ctaTitle}
        subtitle={config.ctaSub}
        primary={badgesOnly ? null : primary}
        secondary={{ label: 'Talk to us', to: '/contact' }}
        field={light ? ink : field}
      >
        {app && <AppDownload app={slug} theme="light" className="mt-9 justify-center" />}
      </DarkCTA>
    </main>
  )
}
