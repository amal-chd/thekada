import { MediaPanel, BrowserFrame, PhoneFrame } from './kit'
import { puzlume } from '../../data/puzlume'
import { SHOTS } from '../../data/agency'

type Shade = 'ocean' | 'dusk' | 'sky' | 'night'
const WORK_SHADES: Record<string, Shade> = {
  'task-pilot': 'dusk',
  'raman-caterings': 'sky',
  'nexstep-europe': 'ocean',
  'inspiro-26': 'dusk',
  whichott: 'night',
  sellix: 'sky',
  detailx: 'night',
  'prana-roots': 'sky',
  dandeli: 'ocean',
}

export const workShowcaseShade = (slug: string): Shade => WORK_SHADES[slug] ?? 'ocean'

/** A browser screenshot in a shade panel. */
export function WebShot({ src, url, alt, shade = 'ocean', className = 'aspect-[16/11]' }: { src: string; url: string; alt: string; shade?: Shade; className?: string }) {
  return (
    <MediaPanel shade={shade} className={`kv-fit-browser ${className}`}>
      <div className="absolute inset-x-[5%] top-[7%] flex justify-center sm:inset-x-[6%] sm:top-[9%]">
        <BrowserFrame src={src} alt={alt} url={url} />
      </div>
    </MediaPanel>
  )
}

type Phone = { src: string; alt: string }

/**
 * Phones in a row, sized against the panel's height (cqh) so they never spill out.
 * On small screens at most two show, so each stays big enough to read.
 * Place inside a panel with `kv-fit-phones` or `kv-fit-browser` (they set the container).
 */
export function PhonesLayout({ shots, max = 3 }: { shots: Phone[]; max?: number }) {
  const list = shots.slice(0, max)
  const n = list.length
  const offsets = ['', 'sm:mt-[3%]', 'sm:mt-[6%]', 'sm:mt-[9%]']
  const size = n === 1
    ? 'w-[min(50%,41cqh,260px)]'
    : n === 2
      ? 'w-[min(40%,38cqh,220px)]'
      : n === 3
        ? 'w-[min(40%,38cqh)] sm:w-[min(27%,36cqh,190px)]'
        : 'w-[min(40%,38cqh)] sm:w-[min(20%,33cqh,180px)]'
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[5%] p-[4%] sm:gap-[3%]">
      {list.map((s, i) => (
        <PhoneFrame key={s.src} src={s.src} alt={s.alt} className={`${size} ${n > 1 ? offsets[i] : ''} ${i >= 2 ? 'hidden sm:block' : ''}`} />
      ))}
    </div>
  )
}

/** A browser screenshot with an optional phone overlapping its corner, sized for any panel. */
export function SiteLayout({ web, mobile, url, alt }: { web: string; mobile?: string; url: string; alt: string }) {
  return (
    <>
      <div className={`absolute top-[6%] flex justify-center sm:top-[9%] ${mobile ? 'left-[4%] w-[80%] sm:left-[5%] sm:w-[74%]' : 'inset-x-[5%] sm:inset-x-[6%]'}`}>
        <BrowserFrame src={web} alt={alt} url={url} />
      </div>
      {mobile && (
        <PhoneFrame src={mobile} alt={`${alt} on a phone`} className="absolute bottom-[5%] right-[4%] w-[min(34%,38cqh)] sm:w-[min(22%,36cqh)]" />
      )}
    </>
  )
}

/** Up to three staggered phone screenshots in a shade panel. */
export function PhoneShots({ shots, shade = 'dusk', className = 'aspect-square sm:aspect-[16/11]' }: { shots: Phone[]; shade?: Shade; className?: string }) {
  return (
    <MediaPanel shade={shade} className={`kv-fit-phones ${className}`}>
      <PhonesLayout shots={shots} />
    </MediaPanel>
  )
}

/**
 * For products without public screenshots yet: logo, name and the product's own
 * feature list as stacked cards — real capabilities, no invented UI data.
 */
export function LogoShot({ logo, name, points = [], shade = 'ocean', className = 'aspect-[16/11]' }: { logo?: string; name: string; points?: string[]; shade?: Shade; className?: string }) {
  const items = points.slice(0, 3)
  return (
    <MediaPanel shade={shade} className={`@container ${className}`}>
      <div className="flex h-full items-center justify-center gap-[6%] p-[6%]">
        <div className="flex shrink-0 flex-col items-center gap-3">
          {logo
            ? <img src={logo} alt="" className="h-16 w-16 rounded-[22%] object-cover shadow-lg sm:h-24 sm:w-24 @3xl:!h-40 @3xl:!w-40" />
            : <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-xl font-bold text-blue-700 shadow-2xl sm:h-24 sm:w-24 sm:rounded-3xl sm:text-3xl">{name.split(' ').map((w) => w[0]).join('')}</span>}
          <span className="text-sm font-semibold text-[var(--kv-ink)] sm:text-lg @3xl:!text-2xl">{name}</span>
        </div>
        {items.length > 0 && (
          <div className="flex min-w-0 max-w-[260px] flex-1 @3xl:max-w-[440px] flex-col items-stretch gap-2 rounded-[10px] border border-dashed border-[var(--kv-ink)]/15 p-3 sm:gap-3 sm:p-5">
            {items.map((pt, i) => (
              <div key={pt} className="flex flex-col items-center gap-2 sm:gap-3">
                <span className="w-full rounded-[4px] border border-[var(--kv-line)] bg-white px-3 py-2 text-center text-[11px] font-medium leading-snug text-[#0B1B33] shadow-sm text-balance sm:text-sm @3xl:!py-5 @3xl:!text-lg">{pt}</span>
                {i < items.length - 1 && <span className="text-xs leading-none text-slate-400">↓</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </MediaPanel>
  )
}

export function PuzlumeShot({ className }: { className?: string }) {
  return <PhoneShots shots={puzlume.screens.map(({ src, label }) => ({ src, alt: `Puzlume — ${label} gameplay` }))} shade="night" className={className} />
}

/** Real screenshots for each product / case study slug. */
export function ProductShot({ slug, name, logo, points, className }: { slug: string; name: string; logo?: string; points?: string[]; className?: string }) {
  switch (slug) {
    case 'puzlume':
      return <PuzlumeShot className={className} />
    case 'kada-ledger':
      return <PhoneShots shots={[
        { src: '/shots/ledger/app-home.webp', alt: 'Kada Ledger dashboard with demo store data' },
      ]} shade="sky" className={className} />
    case 'the-kada':
      return <SiteShot web={SHOTS.webOrder} mobile={SHOTS.mOrderRest} url="order.thekada.in" alt="The Kada ordering website" className={className} />
    case 'kada-stay':
      return <PhoneShots shots={[{ src: SHOTS.hostToday, alt: 'Kada Stay Host — today' }, { src: SHOTS.hostRooms, alt: 'Kada Stay Host — rooms' }, { src: SHOTS.hostRent, alt: 'Kada Stay Host — rent' }]} shade="sky" className={className} />
    case 'kada-dine':
      return <SiteShot web="/shots/work/kadadine-web.webp" mobile={SHOTS.mDine} url="kadadine.thekada.in" alt="Kada Dine website" className={className} />
    case 'sellix':
      return <SiteShot web="/shots/work/sellix.webp" mobile={SHOTS.mSellix} url="sellix.thekada.in" alt="Sellix storefront" shade="sky" className={className} />
    case 'kada-delivery':
      return <SiteShot web="/shots/work/partner-d.webp" mobile={SHOTS.riderLogin} url="partner.thekada.in" alt="Kada Rider sign-up site and app" shade="dusk" className={className} />
    default:
      return <LogoShot logo={logo} name={name} points={points} className={className} />
  }
}

/** A browser screenshot with an optional phone screenshot overlapping it. */
export function SiteShot({ web, mobile, url, alt, shade = 'ocean', className = 'aspect-square sm:aspect-[16/11]' }: { web: string; mobile?: string; url: string; alt: string; shade?: Shade; className?: string }) {
  return (
    <MediaPanel shade={shade} className={`kv-fit-browser ${className}`}>
      <SiteLayout web={web} mobile={mobile} url={url} alt={alt} />
    </MediaPanel>
  )
}

/** The right visual for any work item: its real screenshot, or the Kada product shot. */
export function WorkShot({ item, className }: { item: { slug: string; name: string; image?: string; liveUrl?: string; displayUrl?: string; logo?: string; points?: string[] }; className?: string }) {
  if (item.image) {
    const url = item.displayUrl ?? (item.liveUrl ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '')
    return <WebShot src={item.image} url={url} alt={`${item.name} — screenshot`} shade={workShowcaseShade(item.slug)} className={className} />
  }
  return <ProductShot slug={item.slug} name={item.name} logo={item.logo} points={item.points} className={className} />
}

/**
 * Real screens: browser shots take half a row, phones a quarter. A wrapping flex
 * row (not a fixed grid) so an odd mix centres instead of leaving empty cells.
 */
export function ScreenGallery({ screens }: { screens: { src: string; label: string; kind: 'web' | 'phone'; url?: string }[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {screens.map((s, i) => (
        <figure key={s.src} className={`min-w-0 ${s.kind === 'web' ? 'basis-full md:basis-[calc(50%-0.5rem)]' : 'basis-[calc(50%-0.5rem)] md:basis-[calc(25%-0.75rem)]'}`}>
          {s.kind === 'web' ? (
            <WebShot src={s.src} url={s.url ?? ''} alt={s.label} shade={(['ocean', 'dusk', 'sky', 'night'] as const)[i % 4]} />
          ) : (
            <MediaPanel shade={(['sky', 'dusk', 'ocean', 'night'] as const)[i % 4]} className="px-[13%] py-[11%] md:aspect-[8/11] md:p-0">
              <div className="md:flex md:h-full md:items-start md:justify-center md:pt-[5%]">
                <PhoneFrame src={s.src} alt={s.label} className="mx-auto w-full max-w-[240px] md:mx-0 md:w-[56%]" />
              </div>
            </MediaPanel>
          )}
          <figcaption className="mt-2 text-sm font-medium text-slate-600">{s.label}</figcaption>
        </figure>
      ))}
    </div>
  )
}
