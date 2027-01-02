import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import OrbitRibbon from './OrbitRibbon'
import EvolutionStage from './EvolutionStage'
import { Container, SectionTitle, Btn, FadeIn } from '../site/kit'
import { RiseText, ScrubText, StackCards } from '../site/motion'
import { PRODUCTS } from '../../data/agency'
import { PRODUCT_LOOKS } from '../../data/productVisuals'
import ProductMedia from '../site/ProductMedia'
import AppDownload from '../shared/AppDownload'
import { STORE_APPS } from '../../data/storeLinks'

/* ─────────────── Hero ─────────────── */

export function Hero() {
  return (
    <section className="overflow-clip bg-[#070D20]">
      <EvolutionStage title={<><RiseText>Every age had its tool.</RiseText><br /><RiseText delay={260}>Yours is software.</RiseText></>}>
        <p className="kv-enter" style={{ '--d': '420ms' } as CSSProperties}>
          We build web apps, mobile apps and business systems, with a fixed quote before you pay.
        </p>
        <div className="kv-enter kv-evo-actions" style={{ '--d': '500ms' } as CSSProperties}>
          <Btn to="/start-project" variant="white" size="lg">Start a project</Btn>
          <Btn to="/work" variant="outline-light" size="lg">See our work</Btn>
        </div>
      </EvolutionStage>
    </section>
  )
}

/* ─────────────── Statement ─────────────── */

export function Statement() {
  return (
    <section className="bg-white py-24 sm:py-40">
      <Container>
        <ScrubText
          className="mx-auto max-w-[24ch] text-[2rem] font-semibold leading-[1.12] tracking-[-0.038em] text-[var(--kv-ink)] sm:max-w-none sm:text-[3.1rem] lg:text-[3.9rem]"
          text="We run a food delivery app, a restaurant POS, a hostel manager and a construction platform. So we find out what breaks at peak hour on our own products, before we build yours."
        />
      </Container>
    </section>
  )
}

/* ─────────────── Our products: stacking cards ─────────────── */

type Showcase = { slug: string; field: string; light?: boolean; title: string; body: string; points: string[] }

/** `light` marks a pale field that needs dark text. */
const SHOWCASE: Showcase[] = [
  { slug: 'kada-dine', field: '#C2410C', title: 'Every order in the restaurant, on one screen', body: 'Counter bills, table QR orders and deliveries reach the same kitchen.', points: ['Billing with GST', 'Live kitchen tickets', 'Stock and sales reports'] },
  { slug: 'the-kada', field: '#1D4ED8', title: 'Dinner, a table or a room, from places nearby', body: 'Order food, book a table or find a stay, all in one app made in Kerala.', points: ['Live order tracking', 'Table booking', 'Nightly and monthly stays'] },
  { slug: 'sitecommons', field: '#F3B04A', light: true, title: 'Know what happened on every site today', body: 'Tasks, site diaries, labour, materials and costs for builders with more than one job.', points: ['Tasks with sign-off', 'Daily site reports', 'BOQ and cost control'] },
  { slug: 'kada-stay', field: '#CFE1FF', light: true, title: 'Rooms, guests and rent, from your phone', body: 'One host app for hotels, homestays, hostels and PGs.', points: ['Front desk and housekeeping', 'Beds and residents', 'Monthly rent'] },
  { slug: 'sellix', field: '#0B1B33', title: 'Your shop, online. Keep every rupee', body: 'A store with your own name, orders on WhatsApp and no commission.', points: ['250 themes', 'UPI, card and COD', 'Orders in one list'] },
  { slug: 'puzlume', field: '#5B34B5', title: 'Three cosy puzzles in one small world', body: 'Block Puzzle, Ball Sort and Number Merge. It plays offline, with no clock ticking down.', points: ['Three games', 'Plays offline', 'Free on Android'] },
]

function ShowcaseCard({ item }: { item: Showcase }) {
  const product = PRODUCTS.find((p) => p.to === `/products/${item.slug}`)
  const look = PRODUCT_LOOKS[item.slug]
  if (!product || !look) return null
  const text = item.light ? 'text-[var(--kv-ink)]' : 'text-white'
  const soft = item.light ? 'text-[var(--kv-ink)]/80' : 'text-white/85'
  return (
    <article className="kv-field grid h-full grid-rows-[auto_minmax(0,1fr)] overflow-clip rounded-[24px] sm:rounded-[32px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1" style={{ '--field': item.field } as CSSProperties}>
      <div className="flex flex-col p-6 pb-0 sm:p-10 sm:pb-0 lg:p-14 lg:pr-4">
        <p className={`flex items-center gap-3 text-[0.9375rem] font-semibold sm:text-lg ${text}`}>
          <img src={product.logo} alt="" width={44} height={44} loading="lazy" className="h-9 w-9 rounded-[10px] bg-white object-cover sm:h-11 sm:w-11 sm:rounded-[12px]" />{product.name}
        </p>
        <h3 className={`mt-4 text-[1.75rem] font-semibold leading-[1.03] tracking-[-0.04em] text-balance sm:mt-6 sm:text-[2.6rem] lg:mt-auto lg:text-[3.3rem] ${text}`}>{item.title}</h3>
        <p className={`mt-3 text-[0.9375rem] leading-relaxed sm:mt-5 sm:text-lg ${soft}`}>{item.body}</p>
        <ul className={`mt-5 hidden space-y-2 text-base font-medium lg:block ${text}`}>
          {item.points.map((p) => <li key={p} className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0" aria-hidden />{p}</li>)}
        </ul>
        <div className="mt-5 sm:mt-7 lg:mb-auto">
          <Btn to={product.to} variant={item.light ? 'dark' : 'white'}>See {product.name} <ArrowRight className="h-4 w-4" aria-hidden /></Btn>
        </div>
      </div>
      <div className="relative min-h-0 min-w-0"><ProductMedia bare visual={look.hero} accent={look.accent} className="absolute inset-0" /></div>
    </article>
  )
}

export function ProductStack() {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto w-full max-w-[82.5rem] px-3 sm:px-6">
        <h2 className="sr-only">Products we run</h2>
        <StackCards label="Products we run">
          {SHOWCASE.map((item) => <ShowcaseCard key={item.slug} item={item} />)}
        </StackCards>
      </div>
    </section>
  )
}

/* ─────────────── Download the apps ─────────────── */

export function GetTheApps() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionTitle>Try our software on your own phone</SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">The quickest way to judge our work is to use it.</p>
        </FadeIn>
        <ul className="mt-10 border-t border-[var(--kv-line)] sm:mt-14">
          {Object.entries(STORE_APPS).map(([slug, a]) => (
            <li key={slug} className="flex flex-col gap-4 border-b border-[var(--kv-line)] py-6 md:flex-row md:items-center md:justify-between md:gap-8">
              <Link to={a.to} className="group flex min-w-0 items-center gap-4 sm:gap-5">
                <img src={a.logo} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-[14px] object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="min-w-0">
                  <span className="block text-xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)] group-hover:text-blue-600">{a.name}</span>
                  <span className="block text-[0.9375rem] leading-snug text-slate-600">{a.desc}</span>
                </span>
              </Link>
              <AppDownload app={slug} className="shrink-0" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ─────────────── Closing ─────────────── */

/** The hero's orbit comes back to close the page. */
export function Closing() {
  return (
    <section className="kv-field overflow-clip py-28 text-center sm:py-48">
      <OrbitRibbon className="inset-0 h-full w-full" power={0.9} />
      <div data-orbit aria-hidden className="absolute left-1/2 top-[41%] h-[7.375rem] w-[56vw] sm:top-[40%] sm:h-[10.625rem] sm:w-[44vw]" />
      <Container className="relative">
        <h2 className="mx-auto max-w-4xl text-[2.75rem] font-semibold leading-[0.99] tracking-[-0.047em] text-white text-balance sm:text-[4.5rem] lg:text-[6rem]">Have an idea? Let’s talk.</h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 text-balance sm:text-xl sm:leading-relaxed">A sentence is enough to start. We reply within one working day.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Btn to="/start-project" variant="white" size="lg">Start a project</Btn>
          <Btn to="/contact" variant="outline-light" size="lg">Talk to us</Btn>
        </div>
      </Container>
    </section>
  )
}
