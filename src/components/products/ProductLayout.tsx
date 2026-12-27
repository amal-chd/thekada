import { useState, type ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import { type FAQItem } from '../shared/FAQ'
import { type PreviewConfig } from './AppPreview'
import AppDownload from '../shared/AppDownload'
import { type PricingConfig } from './ProductPricing'
import Seo, { SITE_URL } from '../Seo'
import { breadcrumbLd, faqLd } from '../../lib/schema'
import { metaDescription } from '../../lib/seoText'
import { heading } from '../../lib/heading'
import { live } from '../../data/liveLinks'
import { STORE_APPS } from '../../data/storeLinks'
import { PageIntro, Band, Container, SectionHead, SectionTitle, Eyebrow, CardGrid, FaqList, DarkCTA, FadeIn, Btn } from '../site/kit'
import { ProductShot, ScreenGallery } from '../site/media'
import { PRODUCT_SCREENS } from '../../data/agency'
import { PRODUCT_POSTERS } from '../../data/campaigns'
import PosterRail from '../site/PosterRail'

type IconType = ComponentType<{ size?: number; color?: string }>

export type ProductConfig = {
  logoSrc?: string
  accent: string
  accentSoft: string
  EyebrowIcon: IconType
  eyebrowLabel: string
  title: { pre: string; accent: string; post?: string }
  gradientClass: string
  subtitle: string
  /** `fallback` replaces the button while `href` is listed as offline in data/liveLinks. */
  primaryCta: { label: string; to?: string; href?: string; fallback?: { label: string; href: string } }
  secondaryCta: { label: string; to: string }
  stats: { value: string; label: string }[]
  preview: PreviewConfig
  featuresHeading: string
  featuresSub?: string
  features: { Icon: IconType; title: string; desc: string }[]
  audiencesHeading?: string
  audiences?: { Icon: IconType; label: string; desc: string }[]
  highlight?: { heading: string; text: string; points: string[] }
  pricing?: PricingConfig
  faqs: FAQItem[]
  faqTitle: string
  faqSubtitle: string
  ctaTitle: string
  ctaSub: string
  /** Overrides for the search snippet when the hero copy does not read well as one. */
  seo?: { title?: string; description?: string }
}

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

function Plans({ pricing, primary }: { pricing: PricingConfig; primary: { label: string; to: string } }) {
  const [annual, setAnnual] = useState(true)
  const isUp = !pricing.ctaHref.startsWith('http') || live(pricing.ctaHref)
  const cta = isUp ? { label: pricing.ctaLabel, to: pricing.ctaHref } : primary
  return (
    <>
      <SectionHead eyebrow="Pricing" title={heading(pricing.heading)} subtitle={pricing.subtitle} />
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border border-[var(--kv-line)] bg-white p-1">
          {[{ k: false, l: 'Monthly' }, { k: true, l: 'Yearly' }].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setAnnual(o.k)}
              aria-pressed={annual === o.k}
              className={`min-h-[40px] rounded-full px-5 py-2 text-sm font-semibold transition-colors touch-manipulation ${annual === o.k ? 'bg-[var(--kv-ink)] text-white shadow-xs' : 'text-[var(--kv-ink)] hover:text-blue-600'}`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>
      <div className={`grid grid-cols-1 gap-4 ${pricing.tiers.length === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'}`}>
        {pricing.tiers.map((t) => {
          const price = annual ? t.annual : t.monthly
          return (
            <div key={t.name} className={`flex flex-col rounded-[16px] border bg-white p-7 ${t.popular ? 'border-blue-600 ring-1 ring-blue-600' : 'border-[var(--kv-line)]'}`}>
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold text-[var(--kv-ink)]">{t.name}</p>
                {t.popular && <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white">Popular</span>}
              </div>
              <p className="mt-4 text-4xl font-semibold tracking-tight text-[var(--kv-ink)]">
                {price === null ? 'Custom' : inr(price)}
                {price !== null && <span className="text-base font-medium text-slate-500"> /month</span>}
              </p>
              {t.commissionPercent != null && <p className="mt-1 text-xs text-slate-500">or {t.commissionPercent}% commission instead</p>}
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{t.note}</p>
              <ul className="mt-5 space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-slate-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />{f}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      {pricing.footnote && <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-slate-500">{pricing.footnote}</p>}
      <div className="mt-8 flex justify-center">
        <Btn to={cta.to} variant="dark">{cta.label}</Btn>
      </div>
    </>
  )
}

export default function ProductLayout({ config }: { config: ProductConfig }) {
  const { pathname } = useLocation()
  const slug = pathname.replace(/\/+$/, '').split('/').pop() ?? ''
  const [name, kind] = config.eyebrowLabel.split('·').map((part) => part.trim())
  const title = config.seo?.title ?? (kind ? `${name} · ${kind}` : name)
  const description = config.seo?.description ?? metaDescription(config.subtitle)
  const { primaryCta } = config
  const primary = live(primaryCta.href)
    ? { label: primaryCta.label, to: primaryCta.href! }
    : primaryCta.fallback
      ? { label: primaryCta.fallback.label, to: primaryCta.fallback.href }
      : { label: primaryCta.label, to: primaryCta.to ?? '/contact' }
  const app = STORE_APPS[slug]
  // When the main button is just the Google Play link, the badges replace it.
  const badgesOnly = !!app && primary.to === app.playStore
  const secondary = { label: config.secondaryCta.label, to: config.secondaryCta.to }

  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title={title}
        description={description}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name,
            applicationCategory: 'BusinessApplication',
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
      <PageIntro
        eyebrow={<>{config.logoSrc ? <img src={config.logoSrc} alt="" className="rounded" /> : <config.EyebrowIcon size={14} />} {config.eyebrowLabel}</>}
        title={<>{config.title.pre} <span className="text-blue-600">{heading(config.title.accent, config.title.pre)}</span>{config.title.post ? <> {config.title.post}</> : null}</>}
        subtitle={config.subtitle}
        actions={badgesOnly ? [] : [primary, secondary]}
      >
        {app && <AppDownload app={slug} className={`${badgesOnly ? 'mt-8' : 'mt-5'} justify-center`} />}
        {badgesOnly && <div className="mt-4 flex justify-center"><Btn to={secondary.to} variant="outline">{secondary.label}</Btn></div>}
        <FadeIn delay={0.1} className="mx-auto mt-12 max-w-[1040px]">
          <ProductShot slug={slug} name={name} logo={config.logoSrc} points={config.features.map((f) => f.title)} className="aspect-square sm:aspect-[16/9]" />
        </FadeIn>
      </PageIntro>

      {config.stats.length > 0 && (
        <section className="border-b border-[var(--kv-line)] bg-white">
          <Container className="grid grid-cols-2 lg:grid-cols-4">
            {config.stats.map((s) => (
              <div key={s.label} className="border-[var(--kv-line)] py-6 pr-4 [&:not(:last-child)]:lg:border-r lg:px-6 first:lg:pl-0">
                <p className="text-xl font-semibold tracking-tight text-[var(--kv-ink)]">{s.value}</p>
                <p className="mt-0.5 text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </Container>
        </section>
      )}

      {PRODUCT_SCREENS[slug]?.length ? (
        <Band tone="band">
          <SectionHead eyebrow="Real screens" title={`${name}, as it runs today`} subtitle="Screenshots from the live product — nothing mocked up." />
          <ScreenGallery screens={PRODUCT_SCREENS[slug]} />
        </Band>
      ) : null}

      <Band tone="white">
        <SectionHead eyebrow="Features" title={heading(config.featuresHeading)} subtitle={config.featuresSub} />
        <CardGrid cards={config.features.map((f) => ({ title: f.title, desc: f.desc, icon: <f.Icon size={20} /> }))} />
      </Band>

      {config.highlight && (
        <Band tone="canvas">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <FadeIn className="min-w-0">
              <Eyebrow block>Why {name}</Eyebrow>
              <SectionTitle className="mt-4">{heading(config.highlight.heading)}</SectionTitle>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{config.highlight.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to={primary.to} variant="dark">{primary.label}</Btn>
                <Btn to="/start-project" variant="outline">Build something similar</Btn>
              </div>
            </FadeIn>
            <FadeIn delay={0.06} className="min-w-0">
              <ul className="divide-y divide-[var(--kv-line)] rounded-[16px] border border-[var(--kv-line)] bg-white">
                {config.highlight.points.map((p) => (
                  <li key={p} className="flex gap-3 px-5 py-4 text-[15px] font-medium text-[var(--kv-ink)] sm:px-6">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden />{p}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </Band>
      )}

      {config.audiences && config.audiences.length > 0 && (
        <Band tone="white">
          <SectionHead eyebrow="Who it’s for" title={heading(config.audiencesHeading || 'Made for businesses like yours')} />
          <CardGrid cols={config.audiences.length === 4 ? 4 : 3} cards={config.audiences.map((a) => ({ title: a.label, desc: a.desc, icon: <a.Icon size={20} /> }))} />
        </Band>
      )}

      {PRODUCT_POSTERS[slug] && (
        <PosterRail
          tone="band"
          posters={PRODUCT_POSTERS[slug]}
          eyebrow="From our feed"
          title={`${name}, in everyday moments`}
          subtitle="The small, daily problems this product is built to fix."
        />
      )}

      {config.pricing && (
        <Band tone="canvas" id="pricing">
          <Plans pricing={config.pricing} primary={primary} />
        </Band>
      )}

      <Band tone="white">
        <FaqList items={config.faqs} title={config.faqTitle} />
      </Band>

      <DarkCTA
        title={config.ctaTitle}
        subtitle={config.ctaSub}
        primary={badgesOnly ? null : primary}
        secondary={{ label: 'Build your own', to: '/start-project' }}
      >
        {app && <AppDownload app={slug} theme="light" className="mt-9 justify-center" />}
      </DarkCTA>
    </main>
  )
}
