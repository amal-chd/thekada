import { useRef, type CSSProperties, type FocusEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CreditCard, Mail, MapPin, MessageCircle, type LucideIcon } from 'lucide-react'
import HRail from '../site/HRail'
import { BrowserFrame, PhoneFrame } from '../site/kit'
import { SHOTS } from '../../data/agency'

/* ─────────────── Pictures that show the service at work ─────────────── */

const THEMES = [['40', '71', '8', '125'], ['150', '14', '33', '64']]

/** Real Sellix storefront themes, drifting past in two columns. */
function ThemeWall() {
  return (
    <div role="img" aria-label="Eight storefront themes from Sellix" className="kv-wall-clip absolute inset-0 overflow-hidden">
      <div className="absolute -inset-x-[4%] -bottom-10 top-0 flex rotate-[-5deg] justify-center gap-3 sm:gap-4">
        {THEMES.map((column, c) => (
          <div key={c} className="kv-wall w-[46%]" data-up={c === 0 || undefined}>
            {[...column, ...column].map((id, i) => (
              <img key={i} src={`/shots/products/sellix/theme-${id}.webp`} alt="" width={560} height={1120} loading="lazy" decoding="async" className="mb-3 aspect-[4/5] w-full rounded-[14px] object-cover object-top sm:mb-4" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** The Raman Caterings flow: an enquiry becomes a quote the customer accepts online. */
function QuoteFlow() {
  return (
    <>
      <div className="kv-drift absolute left-[6%] right-[6%] top-[24%] sm:left-[9%] sm:right-[9%]">
        <BrowserFrame src="/shots/work/raman-quote.webp" url="ramancatering.vercel.app/request-quote" alt="The Raman Caterings quotation request form" />
      </div>
      <ol className="absolute inset-x-[6%] top-0 flex justify-between gap-2 sm:inset-x-[9%]">
        {['Enquiry in', 'Quote sent', 'Accepted'].map((step, i) => (
          <li key={step} className="kv-flow-step min-w-0 flex-1 rounded-full bg-white px-2 py-2 text-center text-[0.8125rem] font-semibold text-[#14503A] sm:text-[0.9375rem]" style={{ '--i': i } as CSSProperties}>{step}</li>
        ))}
      </ol>
    </>
  )
}

/** One screen changing from light to dark and back. */
function LightDark() {
  return (
    <div className="absolute left-1/2 top-0 w-[56%] max-w-[15rem] -translate-x-1/2">
      <div className="relative">
        <PhoneFrame src="/shots/app-host-today.webp" alt="A Kada Stay screen in light mode" />
        <PhoneFrame src={SHOTS.hostDark} alt="The same app in dark mode" className="kv-dark absolute inset-0" />
      </div>
    </div>
  )
}

const NODES: { label: string; icon: LucideIcon; x: number; y: number }[] = [
  { label: 'Payments', icon: CreditCard, x: 0, y: 10 },
  { label: 'Maps', icon: MapPin, x: 264, y: 10 },
  { label: 'WhatsApp', icon: MessageCircle, x: 0, y: 236 },
  { label: 'Email', icon: Mail, x: 264, y: 236 },
]
const WIRES = ['M68 62 V112 Q68 149 105 149 H200', 'M332 62 V112 Q332 149 295 149 H200', 'M68 236 V186 Q68 149 105 149 H200', 'M332 236 V186 Q332 149 295 149 H200']

/** Separate services feeding one system. */
function Wiring() {
  return (
    <svg viewBox="-4 0 408 300" role="img" aria-label="Payments, maps, WhatsApp and email connected to one system" className="absolute left-1/2 top-[2%] w-[88%] max-w-[26.25rem] -translate-x-1/2">
      {WIRES.map((d, i) => (
        <g key={d} fill="none" strokeWidth="2">
          <path d={d} stroke="#A9C3F5" />
          <path d={d} pathLength={100} className="kv-pulse" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeDasharray="12 88" strokeDashoffset="12" style={{ '--i': i } as CSSProperties} />
        </g>
      ))}
      <image href="/kadaverse-mark.svg" x="156" y="105" width="88" height="88" />
      {NODES.map(({ label, icon: Icon, x, y }) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <rect width="136" height="52" rx="14" fill="#fff" />
          <Icon x={15} y={16} width={20} height={20} color="#2563EB" />
          <text x="45" y="32" fontSize="16" fontWeight="600" fill="#0B1B33">{label}</text>
        </g>
      ))}
    </svg>
  )
}

/* ─────────────── The rail ─────────────── */

type Offer = { title: string; desc: string; to: string; bg: string; wide?: boolean; dark?: boolean; art: ReactNode }

const OFFERS: Offer[] = [
  {
    title: 'Web platforms', to: '/services/web-development', bg: '#D5E3FF', wide: true,
    desc: 'Ordering, booking, portals and dashboards that work well on any phone.',
    art: (
      <>
        <div className="kv-drift absolute left-[6%] top-0 w-[84%]" style={{ '--from': '3%', '--to': '-3%' } as CSSProperties}>
          <BrowserFrame src={SHOTS.webOrder} url="order.thekada.in" alt="The Kada ordering website" />
        </div>
        <PhoneFrame src={SHOTS.mOrderRest} alt="The same site on a phone" className="kv-offer-phone absolute right-[6%] top-[14%] w-[30%] max-w-[11.875rem]" />
      </>
    ),
  },
  {
    title: 'Mobile apps', to: '/services/mobile-development', bg: '#1F4FE0', dark: true,
    desc: 'iOS and Android from one codebase, published to both stores for you.',
    art: (
      <>
        <PhoneFrame src="/shots/products/kada/phone-tracking.webp" alt="Tracking an order in The Kada" className="kv-tilt-l absolute left-[7%] top-[13%] w-[48%]" />
        <PhoneFrame src="/shots/products/rider/phone-earnings.webp" alt="Earnings in Kada Rider" className="kv-tilt-r absolute right-[7%] top-[2%] w-[48%]" />
      </>
    ),
  },
  {
    title: 'Business software', to: '/services/enterprise-software', bg: '#FFE0AE', wide: true,
    desc: 'One system in place of spreadsheets, notebooks and WhatsApp groups.',
    art: (
      <>
        <div className="kv-drift absolute left-[6%] top-0 w-[92%]" style={{ '--from': '3%', '--to': '-3%' } as CSSProperties}>
          <img src="/shots/products/sitecommons/tasks.webp" alt="The SiteCommons task board" width={1400} height={1007} loading="lazy" decoding="async" className="w-full rounded-[14px] border border-black/5 shadow-[0_30px_60px_-30px_rgba(90,55,0,.5)]" />
        </div>
        <PhoneFrame src="/shots/products/sitecommons/phone-attendance.webp" alt="Marking attendance on site" className="kv-offer-phone absolute right-[6%] top-[14%] w-[30%] max-w-[11.875rem]" />
      </>
    ),
  },
  {
    title: 'SaaS products', to: '/services/saas-development', bg: '#0B1B33', dark: true,
    desc: 'From idea to a paid product, with plans and billing built in.',
    art: <ThemeWall />,
  },
  {
    title: 'Automation & AI', to: '/services/business-automation', bg: '#BFE3CF', wide: true,
    desc: 'Enquiries become quotes, and repeat work runs on its own.',
    art: <QuoteFlow />,
  },
  {
    title: 'UI/UX & MVPs', to: '/services/ui-ux-design', bg: '#DDD9FF',
    desc: 'Clickable designs you can test with users before any code.',
    art: <LightDark />,
  },
  {
    title: 'API integrations', to: '/services/api-integrations', bg: '#E4EDFF',
    desc: 'Payments, maps and messaging connected into one flow.',
    art: <Wiring />,
  },
  {
    title: 'Websites & growth', to: '/services/digital-marketing', bg: '#FFD9C7', wide: true,
    desc: 'Sites that load fast and rank, with SEO and ads measured in enquiries.',
    art: (
      <>
        <div className="kv-drift absolute left-[6%] top-0 w-[84%]" style={{ '--from': '3%', '--to': '-3%' } as CSSProperties}>
          <BrowserFrame src="/shots/work/nexstep.webp" url="nexstep-gilt.vercel.app" alt="The NexStep Europe website" />
        </div>
        <PhoneFrame src="/shots/work/nexstep-m.webp" alt="NexStep Europe on a phone" className="kv-offer-phone absolute right-[6%] top-[14%] w-[30%] max-w-[11.875rem]" />
      </>
    ),
  },
]

const WIDE = 40, NARROW = 25, GAP = 1.5 // rem, as in the width classes below
const PLACES = OFFERS.map((_, i) => OFFERS.slice(0, i).reduce((x, o) => x + (o.wide ? WIDE : NARROW) + GAP, 0))
const LENGTH = PLACES[OFFERS.length - 1] + (OFFERS[OFFERS.length - 1].wide ? WIDE : NARROW)

/**
 * On desktop the cards arrive as a stacked deck, are dealt into a row, and then travel
 * sideways as the page scrolls (home.css, .kv-offers). On touch the deck opens the same way
 * and the row is swiped. Older browsers and reduced motion get the plain row.
 */
export default function ServiceRail() {
  const wrap = useRef<HTMLDivElement>(null)

  // While pinned, a card reached with the Tab key may be off to the side: scroll to it.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = wrap.current
    const row = e.target.closest('ul')
    const card = e.target.closest('li')
    if (!el || !row || !card || !e.target.matches(':focus-visible')) return
    const room = el.offsetHeight - window.innerHeight
    if (getComputedStyle(row).overflowX !== 'visible' || room <= 0) return
    const first = row.children[0] as HTMLElement
    const last = row.children[row.children.length - 1] as HTMLElement
    const travel = last.offsetLeft + last.offsetWidth + first.offsetLeft - window.innerWidth
    const share = Math.min(1, (card.offsetLeft - first.offsetLeft) / travel)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + room * share })
  }

  return (
    <div ref={wrap} className="kv-offers" style={{ '--length': `${LENGTH}rem` } as CSSProperties} onFocus={onFocus}>
      <HRail
        eyebrow="What we build"
        title="Software shaped around how you work"
        link={{ to: '/services', label: 'All services' }}
        label="Services"
        itemClassName=""
      >
        {OFFERS.map((o, i) => (
          <Link
            key={o.title}
            to={o.to}
            className={`kv-offer kv-stage group relative flex h-[27.5rem] flex-col overflow-hidden rounded-[24px] sm:h-[32.5rem] sm:rounded-[28px] ${o.wide ? 'w-[84vw] max-w-[40rem] sm:w-[40rem]' : 'w-[76vw] max-w-[25rem] sm:w-[25rem]'} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600`}
            style={{ background: o.bg, '--i': i, '--x': `${PLACES[i]}rem`, '--w': `${o.wide ? WIDE : NARROW}rem` } as CSSProperties}
          >
            <span className={`block p-6 pb-0 sm:p-8 sm:pb-0 ${o.dark ? 'text-white' : 'text-[var(--kv-ink)]'}`}>
              <span className="flex items-start justify-between gap-4">
                <span role="heading" aria-level={3} className="text-2xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[1.9rem]">{o.title}</span>
                <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className={`mt-2 block max-w-[34ch] text-[0.9375rem] leading-relaxed sm:text-base ${o.dark ? 'text-white/85' : 'text-[var(--kv-ink)]/80'}`}>{o.desc}</span>
            </span>
            <span className="relative mt-6 block min-h-0 flex-1 sm:mt-7">{o.art}</span>
          </Link>
        ))}
      </HRail>
    </div>
  )
}
