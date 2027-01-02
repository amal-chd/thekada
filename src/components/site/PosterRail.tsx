import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Eyebrow, SectionTitle, FadeIn } from './kit'
import HRail from './HRail'
import type { Poster } from '../../data/campaigns'

function PosterCard({ poster }: { poster: Poster }) {
  const img = (
    <img
      src={poster.src}
      alt={poster.alt}
      width={720}
      height={900}
      loading="lazy"
      decoding="async"
      className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
    />
  )
  const cls = 'group block overflow-hidden rounded-[14px] border border-[var(--kv-line)] bg-slate-100 shadow-[0_18px_40px_-28px_rgba(11,27,51,0.45)]'
  return poster.to
    ? <Link to={poster.to} className={`${cls} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600`}>{img}</Link>
    : <div className={cls}>{img}</div>
}

/** Campaign posters (4:5): a grid when there are four or fewer, otherwise a swipe rail. */
export default function PosterRail({
  posters, eyebrow = 'From our feed', title, subtitle, tone = 'white',
}: {
  posters: Poster[]
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  tone?: 'white' | 'band' | 'canvas'
}) {
  if (!posters.length) return null

  if (posters.length > 4) {
    return (
      <HRail eyebrow={eyebrow} title={title} subtitle={subtitle} tone={tone} label="Campaign posters" itemClassName="w-[72vw] max-w-[18.75rem] sm:w-[17.5rem] sm:max-w-none">
        {posters.map((poster) => <PosterCard key={poster.src} poster={poster} />)}
      </HRail>
    )
  }

  const bg = tone === 'band' ? 'bg-[var(--kv-band)]' : tone === 'canvas' ? 'bg-[var(--kv-canvas)]' : 'bg-white'
  return (
    <section className={`${bg} py-16 sm:py-24`}>
      <Container>
        <FadeIn className="max-w-2xl">
          <Eyebrow block>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-4">{title}</SectionTitle>
          {subtitle && <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate-600">{subtitle}</p>}
        </FadeIn>
        <ul className={`no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 ${posters.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
          {posters.map((poster) => (
            <li key={poster.src} className="w-[72vw] max-w-[18.75rem] shrink-0 snap-start sm:w-auto sm:max-w-none"><PosterCard poster={poster} /></li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
