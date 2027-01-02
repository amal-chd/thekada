import type { CSSProperties } from 'react'
import { BrowserFrame, PhoneFrame, Shot, type Only } from './kit'

/**
 * One product visual. `web` is a desktop screenshot, `phones` are phone screens.
 *
 * Desktop captures are unreadable at phone width, so small screens get the phone
 * screens when there are any, and otherwise `crop`, a close-up of the desktop one.
 */
export type ProductVisual = {
  alt: string
  web?: string
  url?: string
  crop?: string
  phones?: { src: string; alt: string }[]
  /** A single piece of the interface, beside one phone (tablet and up). */
  card?: { src: string; alt: string }
}

export const stageStyle = (accent: string): CSSProperties => ({
  background: `linear-gradient(165deg, color-mix(in srgb, ${accent} 20%, #fff) 0%, color-mix(in srgb, ${accent} 52%, #fff) 100%)`,
})

// Phones run off the bottom of the stage, so they stay large enough to read.
const WIDE: Record<number, string[]> = {
  1: ['left-1/2 -translate-x-1/2 top-[8%] w-[50cqh]'],
  2: ['left-[14%] top-[8%] w-[min(36%,46cqh)]', 'right-[14%] top-[17%] w-[min(36%,46cqh)]'],
  3: ['left-1/2 -translate-x-1/2 top-[7%] w-[min(38%,46cqh)] z-[3]', 'left-1/2 -translate-x-[158%] top-[17%] w-[min(35%,42cqh)]', 'left-1/2 translate-x-[58%] top-[17%] w-[min(35%,42cqh)]'],
}
// On a colour field: two big phones, the second running off the edge.
const FIELD = ['left-[9%] top-[9%] w-[min(43%,54cqh)] z-[3]', 'right-[1%] top-[21%] w-[min(41%,51cqh)]']
const FIELD_NARROW = ['left-[7%] top-[9%] w-[min(52%,62cqh)] z-[3]', 'right-[-4%] top-[22%] w-[min(48%,58cqh)]']
const NARROW: Record<number, string[]> = {
  1: ['left-1/2 -translate-x-1/2 top-[8%] w-[62%]'],
  2: ['left-[6%] top-[7%] w-[52%] z-[3]', 'right-[-8%] top-[20%] w-[50%]'],
  3: ['left-1/2 -translate-x-1/2 top-[7%] w-[54%] z-[3]', 'left-[-28%] top-[20%] w-[48%]', 'right-[-28%] top-[20%] w-[48%]'],
}

function Phones({ phones, slots, pair, eager, hero, only }: { phones: { src: string; alt: string }[]; slots: Record<number, string[]>; pair?: string[]; eager?: boolean; hero?: boolean; only: Only }) {
  const list = phones.slice(0, pair && phones.length > 1 ? 2 : 3)
  return (
    <>
      {list.map((p, i) => (
        <PhoneFrame
          key={p.src}
          src={p.src}
          alt={p.alt}
          eager={eager}
          first={hero && i === 0}
          only={only}
          className={`kv-drift absolute ${pair && list.length > 1 ? pair[i] : slots[list.length][i]}`}
          // The front phone moves least, so the picture gains depth as it scrolls past.
          style={{ '--from': i === 0 ? '4%' : '11%', '--to': i === 0 ? '-2%' : '-6%' } as CSSProperties}
        />
      ))}
    </>
  )
}

export default function ProductMedia({ visual, accent, bare = false, eager = false, hero = false, className = 'aspect-[4/5] sm:aspect-[4/3]' }: { visual: ProductVisual; accent: string; /** No panel of its own: it sits on a colour field. */ bare?: boolean; /** Fetch the pictures now, even while another covers them. */ eager?: boolean; /** The opening picture of a page. */ hero?: boolean; className?: string }) {
  const { web, crop, url, alt, phones = [], card } = visual
  return (
    <div className={`kv-stage isolate overflow-hidden [container-type:size] ${bare ? '' : 'relative rounded-[18px] sm:rounded-[24px]'} ${className}`} style={bare ? undefined : stageStyle(accent)}>
      <div className="absolute inset-0 sm:hidden">
        {phones.length
          ? <Phones phones={phones} slots={NARROW} pair={bare ? FIELD_NARROW : undefined} eager={eager} hero={hero} only="narrow" />
          : <Shot src={(crop ?? web)!} alt={alt} eager={eager} first={hero} only="narrow" className="absolute left-[7%] top-[8%] w-[104%] max-w-none rounded-[12px] border border-[var(--kv-ink)]/10 bg-white shadow-[0_30px_60px_-30px_rgba(11,27,51,.35)]" />}
      </div>
      <div className="absolute inset-0 hidden sm:block">
        {web ? (
          <>
            <BrowserFrame eager={eager} only="wide" src={web} alt={alt} url={url} className={phones.length ? 'kv-stage-web !absolute left-[5%] top-[9%] w-[82%]' : 'kv-stage-web !absolute left-[6%] top-[9%] w-[88%]'} />
            {phones[0] && <PhoneFrame eager={eager} only="wide" src={phones[0].src} alt={phones[0].alt} className="kv-drift absolute bottom-[5%] right-[4%] w-[min(25%,37cqh)]" style={{ '--from': '14%', '--to': '-8%' } as CSSProperties} />}
          </>
        ) : card ? (
          <>
            <PhoneFrame only="wide" eager={eager} src={phones[0].src} alt={phones[0].alt} className="absolute left-[8%] top-[8%] w-[min(38%,48cqh)]" />
            <Shot src={card.src} alt={card.alt} eager={eager} only="wide" className="absolute right-[7%] top-1/2 w-[41%] -translate-y-1/2 rounded-[16px] border border-[var(--kv-ink)]/10 shadow-[0_30px_60px_-30px_rgba(11,27,51,.4)]" />
          </>
        ) : <Phones phones={phones} eager={eager} hero={hero} only="wide" slots={WIDE} pair={bare ? FIELD : undefined} />}
      </div>
    </div>
  )
}
