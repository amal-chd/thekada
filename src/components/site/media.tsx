import type { CSSProperties } from 'react'
import { MediaPanel, BrowserFrame, PhoneFrame } from './kit'
import ProductMedia from './ProductMedia'
import { PRODUCT_LOOKS } from '../../data/productVisuals'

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
        <PhoneFrame key={s.src} src={s.src} alt={s.alt} className={`kv-drift ${size} ${n > 1 ? offsets[i] : ''} ${i >= 2 ? 'hidden sm:block' : ''}`} style={{ '--from': `${2 + i * 2}%`, '--to': `${-1 - i}%` } as CSSProperties} />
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
          <div className="flex min-w-0 max-w-[16.25rem] flex-1 @3xl:max-w-[27.5rem] flex-col items-stretch gap-2 rounded-[10px] border border-dashed border-[var(--kv-ink)]/15 p-3 sm:gap-3 sm:p-5">
            {items.map((pt, i) => (
              <div key={pt} className="flex flex-col items-center gap-2 sm:gap-3">
                <span className="w-full rounded-[4px] border border-[var(--kv-line)] bg-white px-3 py-2 text-center text-[0.6875rem] font-medium leading-snug text-[#0B1B33] shadow-sm text-balance sm:text-sm @3xl:!py-5 @3xl:!text-lg">{pt}</span>
                {i < items.length - 1 && <span className="text-xs leading-none text-slate-400">↓</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </MediaPanel>
  )
}

/** The lead screenshot of one of our products, on a panel in that product's colour. */
export function ProductShot({ slug, name, logo, points, className }: { slug: string; name: string; logo?: string; points?: string[]; className?: string }) {
  const look = PRODUCT_LOOKS[slug]
  return look
    ? <ProductMedia visual={look.hero} accent={look.accent} className={className} />
    : <LogoShot logo={logo} name={name} points={points} className={className} />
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
