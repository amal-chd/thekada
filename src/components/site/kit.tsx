/**
 * KadaVerse site kit.
 *
 * One type family for every heading (semibold, tight tracking), calm canvas and
 * hairline borders, and real product screenshots set on soft tinted panels.
 * The serif face is kept for pull quotes only.
 */
import { Children, createContext, useContext, useId, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { heading } from '../../lib/heading'
import { RiseText } from './motion'
import { useMedia } from './hooks'
import Fold from './Fold'
import { SMALL_SHOTS, THUMB_SHOTS } from '../../data/smallShots'

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to)

/* ─────────────── Layout ─────────────── */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`kv-gutter mx-auto w-full max-w-[75rem] ${className}`}>{children}</div>
}

type Tone = 'canvas' | 'band' | 'band2' | 'dark' | 'white'
const TONES: Record<Tone, string> = {
  canvas: 'bg-[var(--kv-canvas)]',
  band: 'bg-[var(--kv-band)]',
  band2: 'bg-[var(--kv-band-2)]',
  dark: 'bg-[var(--kv-ink)] text-white',
  white: 'bg-white',
}

export function Band({ tone = 'canvas', children, className = '', id }: { tone?: Tone; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`${TONES[tone]} py-14 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

/** Rises into place as it scrolls in. CSS only, so the text is there before any script runs. */
export function FadeIn({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`kv-reveal ${className}`}>{children}</div>
}

/** Cards side by side from 640px up; on phones one row to swipe through, with the next card peeking in. */
export function Swipe({ label, cols = 'sm:grid-cols-3', item = 'w-[78vw] max-w-[20rem]', className = '', children }: { label: string; cols?: string; item?: string; className?: string; children: ReactNode }) {
  const phone = useMedia('(max-width: 639.98px)')
  return (
    <ul aria-label={label} tabIndex={phone ? 0 : undefined} className={`kv-rail no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 ${cols} ${className}`}>
      {Children.map(children, (child) => <li className={`shrink-0 snap-start sm:w-auto sm:max-w-none ${item}`}>{child}</li>)}
    </ul>
  )
}

/* ─────────────── Type ─────────────── */

export function Eyebrow({ children, block = false, dark = false, className = '' }: { children: ReactNode; block?: boolean; dark?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.08em] ${dark ? 'text-blue-200/80' : 'text-slate-500'} ${className}`}>
      {block && <span className="inline-block h-2.5 w-4 bg-blue-600" aria-hidden />}
      {children}
    </p>
  )
}

/** Display heading: the h1 size for heroes, the section size otherwise. */
export function Display({ children, as: Tag = 'h2', className = '', dark = false }: { children: ReactNode; as?: 'h1' | 'h2'; className?: string; dark?: boolean }) {
  const size = Tag === 'h1' ? 'text-[2.2rem] sm:text-5xl lg:text-[3.75rem] tracking-[-0.04em]' : 'text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] tracking-[-0.038em]'
  return (
    <Tag className={`${size} font-semibold leading-[1.04] text-balance break-words ${dark ? 'text-white' : 'text-[var(--kv-ink)]'} ${className}`}>
      {children}
    </Tag>
  )
}

export const Hl = ({ children }: { children: ReactNode }) => <span className="text-blue-600">{children}</span>

/** Section title — the same face and size as `Display` h2, for left-aligned sections. */
export function SectionTitle({ children, className = '', dark = false, as: Tag = 'h2' }: { children: ReactNode; className?: string; dark?: boolean; as?: 'h2' | 'h3' }) {
  const size = Tag === 'h3' ? 'text-[1.7rem] sm:text-[2rem]' : 'text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem]'
  return (
    <Tag className={`${size} font-semibold leading-[1.05] tracking-[-0.036em] text-balance break-words ${dark ? 'text-white' : 'text-[var(--kv-ink)]'} ${className}`}>
      {children}
    </Tag>
  )
}

/* ─────────────── Buttons ─────────────── */

type BtnVariant = 'primary' | 'dark' | 'outline' | 'outline-light' | 'white'
const BTN: Record<BtnVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 hover:border-blue-700',
  dark: 'bg-[var(--kv-ink)] text-white hover:bg-[#13294a] border border-[var(--kv-ink)]',
  outline: 'bg-transparent text-[var(--kv-ink)] border border-[var(--kv-ink)]/35 hover:border-[var(--kv-ink)] hover:bg-[var(--kv-ink)] hover:text-white',
  'outline-light': 'bg-transparent text-white border border-white/60 hover:bg-white hover:text-[var(--kv-ink)]',
  white: 'bg-white text-[var(--kv-ink)] border border-white hover:bg-blue-50',
}

export function Btn({
  to, children, variant = 'primary', size = 'md', block = false, className = '',
}: { to: string; children: ReactNode; variant?: BtnVariant; size?: 'sm' | 'md' | 'lg'; block?: boolean; className?: string }) {
  const sz = size === 'lg' ? 'min-h-[3rem] px-6 py-3.5 text-base' : size === 'sm' ? 'min-h-[2.5rem] px-3.5 py-2 text-sm' : 'min-h-[2.75rem] px-5 py-2.5 text-[0.9375rem]'
  const cls = `inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-[background-color,color,border-color,transform] duration-200 touch-manipulation active:scale-[0.98] ${sz} ${BTN[variant]} ${block ? 'w-full' : ''} ${className}`
  if (isExternal(to) || to.startsWith('#')) {
    const ext = to.startsWith('http')
    return <a href={to} className={cls} target={ext ? '_blank' : undefined} rel={ext ? 'noopener noreferrer' : undefined}>{children}</a>
  }
  return <Link to={to} className={cls}>{children}</Link>
}

export function TextLink({ to, children, dark = false }: { to: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link to={to} className={`group inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem] font-semibold ${dark ? 'text-white' : 'text-[var(--kv-ink)]'} hover:text-blue-600`}>
      <span className={`flex h-7 w-7 items-center justify-center rounded-full border ${dark ? 'border-white/50' : 'border-[var(--kv-ink)]'} transition-colors group-hover:border-blue-600`}>
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
      {children}
    </Link>
  )
}

/* ─────────────── Media ─────────────── */

/** Which screens a picture is drawn on, when a layout swaps it at 640px. */
export type Only = 'narrow' | 'wide'
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

/** Set around pictures drawn two across on phones, so those fetch a thumbnail. */
export const ThumbContext = createContext(false)

/** A screenshot that costs nothing on the screens where its layout is hidden. */
export function Shot({ src, alt, only, eager = false, first = false, className = '' }: { src: string; alt: string; only?: Only; eager?: boolean; /** The biggest thing in view when the page opens. */ first?: boolean; className?: string }) {
  const thumb = useContext(ThumbContext) && only !== 'wide' && THUMB_SHOTS.has(src)
  // No `auto` in sizes: browsers then ignore the picture's own height and flatten it.
  const small = eager ? undefined : SMALL_SHOTS[src]
  const sizes = small && { srcSet: `${src.replace('.webp', `-${small[1]}.webp`)} ${small[1]}w, ${src} ${small[0]}w`, sizes: `(max-width: 639.98px) ${Math.floor(small[1] / 3)}px, ${small[0]}px` }
  const img = <img {...sizes} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : undefined} decoding="async" className={className} />
  if (thumb) return <picture className="contents"><source media={only ? '(min-width: 640px)' : '(max-width: 639.98px)'} srcSet={only ? BLANK : src.replace('.webp', '-thumb.webp')} /><img src={only ? src.replace('.webp', '-thumb.webp') : src} alt={alt} loading="lazy" decoding="async" className={className} /></picture>
  return only
    ? <picture className="contents"><source media={only === 'narrow' ? '(min-width: 640px)' : '(max-width: 639.98px)'} srcSet={BLANK} />{img}</picture>
    : img
}

type Shade = 'ocean' | 'dusk' | 'sky' | 'night'
const SHADES: Record<Shade, string> = {
  ocean: 'linear-gradient(155deg, #EAF1FE 0%, #D3E1FB 100%)',
  dusk: 'linear-gradient(155deg, #EEEDFB 0%, #D9DDF7 100%)',
  sky: 'linear-gradient(155deg, #F3F6FB 0%, #E0E8F4 100%)',
  night: 'linear-gradient(155deg, #172B4D 0%, #0B1B33 100%)',
}

/** The panel product shots sit on — a soft tint (or deep ink for `night`). */
export function MediaPanel({ children, shade = 'ocean', className = '', style }: { children: ReactNode; shade?: Shade; className?: string; style?: CSSProperties }) {
  return (
    <div className={`kv-stage kv-media-panel kv-media-panel--${shade} relative isolate overflow-hidden rounded-[24px] ${className}`} style={{ background: SHADES[shade], ...style }}>
      <div className="relative z-[2] h-full w-full">{children}</div>
    </div>
  )
}

export function BrowserFrame({ src, alt, url, className = '', eager = false, only }: { src: string; alt: string; url?: string; className?: string; eager?: boolean; only?: Only }) {
  return (
    <div className={`kv-browser-shell ${className}`}>
      <span aria-hidden className="kv-browser-backplate" />
      <div className="kv-browser-window">
        <div className="kv-browser-toolbar flex items-center gap-2 px-3">
          <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
          <span className="h-2 w-2 rounded-full bg-[#ffc857]" />
          <span className="h-2 w-2 rounded-full bg-[#38c98a]" />
          {url && <span aria-hidden className="kv-browser-address ml-2 min-w-0 truncate rounded-md px-2.5 py-1 text-[0.625rem] font-medium text-slate-500 sm:text-[0.6875rem]">{url}</span>}
        </div>
        <Shot src={src} alt={alt} eager={eager} first={eager && only === 'wide'} only={only} className="block h-auto w-full" />
      </div>
    </div>
  )
}

export function PhoneFrame({ src, alt, className = '', style, eager = false, first = false, only }: { src: string; alt: string; className?: string; style?: CSSProperties; /** For phones in view when the page opens. */ eager?: boolean; first?: boolean; only?: Only }) {
  const hasPositionClass = /(^|\s)(absolute|fixed|relative|static|sticky)(\s|$)/.test(className)
  return (
    <div className={`kv-phone-shell ${hasPositionClass ? '' : 'relative'} ${className}`} style={style}>
      <div className="kv-phone-screen">
        <Shot src={src} alt={alt} eager={eager} first={first} only={only} className="block h-full w-full object-cover object-top" />
      </div>
    </div>
  )
}

/** A plus whose upright folds away when its row opens. */
function PlusMinus({ open, className = '' }: { open: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`shrink-0 transition-colors duration-300 ${open ? 'text-blue-600' : ''} ${className}`} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 10h14" />
      <path d="M10 3v14" className={`origin-center transition-transform duration-300 ${open ? 'scale-y-0' : ''}`} />
    </svg>
  )
}

/* ─────────────── Feature accordion + split section ─────────────── */

export type Feature = { title: string; body: string }

export function FeatureList({ items, dark = false }: { items: Feature[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div>
      <Eyebrow dark={dark} className="mb-1">Features</Eyebrow>
      <ul>
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <li key={f.title} className={`border-b ${dark ? 'border-white/15' : 'border-[var(--kv-line)]'}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-4 py-3.5 text-left text-[0.9375rem] font-semibold ${dark ? 'text-white' : 'text-[var(--kv-ink)]'}`}
              >
                {f.title}
                <PlusMinus open={isOpen} className="h-4 w-4" />
              </button>
              <Fold open={isOpen}>
                <p className={`pb-4 text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{f.body}</p>
              </Fold>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Text column (eyebrow, serif title, copy, features, stacked buttons) beside a big media panel. */
export function SplitFeature({
  eyebrow, title, body, features, actions = [], media, reverse = false,
}: {
  eyebrow: string
  title: ReactNode
  body: ReactNode
  features?: Feature[]
  actions?: { label: string; to: string }[]
  media: ReactNode
  reverse?: boolean
}) {
  return (
    <div className={`grid items-center gap-10 lg:gap-16 ${reverse ? 'lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.85fr)] lg:[&>*:first-child]:order-2' : 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]'}`}>
      <FadeIn className="min-w-0">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionTitle className="mt-4 lg:!text-[2.5rem]">{title}</SectionTitle>
        <div className="mt-4 text-[0.9375rem] leading-relaxed text-slate-700">{body}</div>
        {features && <div className="mt-8"><FeatureList items={features} /></div>}
        {actions.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map((a, i) => (
              <Btn key={a.label} to={a.to} variant={i === 0 ? 'dark' : 'outline'}>{a.label}</Btn>
            ))}
          </div>
        )}
      </FadeIn>
      <div className="kv-settle min-w-0">{media}</div>
    </div>
  )
}

/* ─────────────── Page intro (inner pages) ─────────────── */

export interface PageAction { label: ReactNode; to: string }

/**
 * Opening band for inner pages. Same props as the kit's PageHeader so pages can
 * switch by import alone.
 */
export function PageIntro({
  eyebrow, title, subtitle, actions = [],  className = '', children,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  actions?: PageAction[]
  className?: string
  children?: ReactNode
}) {
  return (
    <section
      className={`kv-hero pb-14 pt-[calc(var(--head)+44px)] sm:pb-20 sm:pt-[calc(var(--head)+64px)] ${className}`}
      style={{ background: 'linear-gradient(180deg, #D3E2FF 0%, #ECF2FF 52%, var(--kv-canvas) 100%)' }}
    >
      <Container>
        {eyebrow && (
          <p className="kv-enter flex items-center gap-2 text-[0.9375rem] font-semibold text-blue-700 [&_img]:h-4 [&_img]:w-4 [&>svg]:h-4 [&>svg]:w-4">{eyebrow}</p>
        )}
        <h1 className="mt-4 max-w-[17ch] text-[2.6rem] font-semibold leading-[1] tracking-[-0.045em] text-[var(--kv-ink)] text-balance break-words sm:max-w-[20ch] sm:text-[4rem] lg:text-[5rem]">
          <RiseText>{title}</RiseText>
        </h1>
        {(subtitle || actions.length > 0) && (
          <div className="kv-enter mt-7 flex flex-col gap-7 sm:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-14" style={{ '--d': '260ms' } as CSSProperties}>
            {subtitle && <p className="max-w-2xl text-base leading-relaxed text-slate-700 text-pretty sm:text-xl sm:leading-relaxed">{subtitle}</p>}
            {actions.length > 0 && (
              <div className="flex shrink-0 flex-wrap gap-3">
                {actions.map((a, i) => (
                  <Btn key={i} to={a.to} size="lg" variant={i === 0 ? 'primary' : 'outline'}>{a.label}</Btn>
                ))}
              </div>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}

/* ─────────────── Closing CTA ─────────────── */

export function DarkCTA({
  title, subtitle, primary = { label: 'Start a project', to: '/start-project' }, secondary = { label: 'Talk to us', to: '/contact' }, children, field, id,
}: {
  title: ReactNode
  subtitle?: ReactNode
  /** null leaves only the secondary button, for when `children` holds the main action. */
  primary?: { label: string; to: string } | null
  secondary?: { label: string; to: string }
  /** Shown above the buttons, e.g. app store badges. */
  children?: ReactNode
  /** The closing colour: brand blue, or the product's own. */
  field?: string
  id?: string
}) {
  return (
    <section id={id} className="kv-field overflow-clip py-20 text-center sm:py-36" style={{ '--glow': '78%', ...(field && { '--field': field }) } as CSSProperties}>
      <Container className="relative">
        <h2 className="mx-auto max-w-4xl text-[2.6rem] font-semibold leading-[1] tracking-[-0.045em] text-white text-balance sm:text-[4rem] lg:text-[5rem]">{typeof title === 'string' ? heading(title) : title}</h2>
        {subtitle && <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/95 sm:text-xl sm:leading-relaxed">{subtitle}</p>}
        {children}
        <div className={`${children ? 'mt-5' : 'mt-9'} flex flex-wrap justify-center gap-3`}>
          {primary && <Btn to={primary.to} variant="white" size="lg">{primary.label}</Btn>}
          <Btn to={secondary.to} variant="outline-light" size="lg">{secondary.label}</Btn>
        </div>
      </Container>
    </section>
  )
}

/* ─────────────── Hairline FAQ ─────────────── */

export function FaqList({ items, title = 'Questions, answered' }: { items: { q: string; a: string }[]; title?: ReactNode }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="min-w-0">
        <SectionTitle>{typeof title === 'string' ? heading(title) : title}</SectionTitle>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate-600">
          Something else on your mind? <Link to="/contact" className="font-semibold text-blue-600 underline-offset-4 hover:underline">Ask us directly</Link> — a real person replies.
        </p>
      </div>
      <ul className="min-w-0 border-t border-[var(--kv-line)]">
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <li key={f.q} className="border-b border-[var(--kv-line)]">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[var(--kv-ink)] sm:text-lg"
              >
                {f.q}
                <PlusMinus open={isOpen} className="h-5 w-5" />
              </button>
              <Fold open={isOpen} id={`${id}-${i}`}>
                <p className="pb-6 pr-10 text-[0.9375rem] leading-relaxed text-slate-600">{f.a}</p>
              </Fold>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ─────────────── Hairline card grid ─────────────── */

export type GridCard = { title: string; desc?: ReactNode; to?: string; cta?: string; icon?: ReactNode; meta?: string; points?: string[] }

/**
 * Cells share hairline borders. Cards with `to` are links. On phones each card is a row
 * (icon, words, arrow); cards that are only a name sit two across.
 */
export function CardGrid({ cards, cols = 3 }: { cards: GridCard[]; cols?: 2 | 3 | 4 }) {
  const c = cols === 4 ? 'lg:grid-cols-4' : cols === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
  const names = cards.every((card) => !card.desc && !card.meta && !card.to && !card.points)
  // The last card widens to finish its row, so a grid never ends on an empty cell.
  const gap = (cols - (cards.length % cols)) % cols
  const lastCls = `${cards.length % 2 ? `sm:col-span-2 ${names ? 'col-span-2' : ''}` : ''} ${['lg:col-span-1', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-4'][gap]}`
  return (
    <div className="overflow-hidden rounded-[20px] border border-[var(--kv-line)] sm:rounded-[24px]">
    <div className={`-mb-px -mr-px grid ${names ? 'grid-cols-2' : 'grid-cols-1'} sm:grid-cols-2 ${c}`}>
      {cards.map((card, i) => {
        const body = (
          <>
            {card.icon && <span className={`flex shrink-0 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600 sm:h-10 sm:w-10 [&>svg]:h-5 [&>svg]:w-5 [&_img]:h-full [&_img]:w-full ${names ? 'h-9 w-9' : 'h-11 w-11'}`}>{card.icon}</span>}
            <span className={`block min-w-0 flex-1 ${card.icon ? 'sm:mt-5' : ''}`}>
              {card.meta && <span className="mb-0.5 block text-[0.8125rem] font-medium text-slate-500">{card.meta}</span>}
              <span className={`block font-semibold leading-snug text-[var(--kv-ink)] sm:text-lg ${names ? 'text-[0.9375rem]' : 'text-[1.0625rem]'} ${card.to ? 'group-hover:text-blue-600' : ''}`}>{card.title}</span>
              {card.desc && <span className="mt-1 block text-[0.9375rem] leading-relaxed text-slate-600 sm:mt-2">{card.desc}</span>}
              {card.points && (
                <ul className="mt-4 space-y-1.5">
                  {card.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-slate-700"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />{p}</li>
                  ))}
                </ul>
              )}
            </span>
            {card.to && (
              <span className="inline-flex shrink-0 items-center gap-1.5 self-center text-sm font-semibold text-[var(--kv-ink)] group-hover:text-blue-600 sm:self-auto sm:pt-6">
                <span className="max-sm:sr-only">{card.cta ?? 'Learn more'}</span> <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 max-sm:text-slate-400 sm:h-4 sm:w-4" aria-hidden />
              </span>
            )}
          </>
        )
        const cls = `group flex min-w-0 border-b border-r border-[var(--kv-line)] bg-white transition-colors sm:flex-col sm:items-stretch sm:gap-0 sm:p-7 ${names ? 'items-center gap-3 p-4' : `gap-4 p-5 ${card.desc && !card.to ? '' : 'items-center'}`} ${i === cards.length - 1 ? lastCls : ''}`
        if (!card.to) return <div key={card.title} className={cls}>{body}</div>
        return isExternal(card.to)
          ? <a key={card.title} href={card.to} target={card.to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`${cls} hover:bg-[var(--kv-band)]`}>{body}</a>
          : <Link key={card.title} to={card.to} className={`${cls} hover:bg-[var(--kv-band)]`}>{body}</Link>
      })}
    </div>
    </div>
  )
}

/** Section heading: eyebrow + sans display + optional line. */
export function SectionHead({ eyebrow, title, subtitle, dark = false, className = '' }: { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <FadeIn className={`mb-8 max-w-3xl sm:mb-14 ${className}`}>
      {eyebrow && <Eyebrow block dark={dark}>{eyebrow}</Eyebrow>}
      <Display dark={dark} className={eyebrow ? 'mt-4' : ''}>{title}</Display>
      {subtitle && <p className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
    </FadeIn>
  )
}
