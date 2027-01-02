import { useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { PageIntro, Band, SectionHead, FaqList, DarkCTA, FadeIn } from '../components/site/kit'
import ServiceMedia from '../components/services/ServiceMedia'
import { useMedia, useNear, usePassed } from '../components/site/hooks'
import HowWeWork from '../components/site/HowWeWork'
import { SERVICES, AGENCY_FAQ, ENGAGEMENTS } from '../data/agency'

/**
 * Every service as one big list. The picture follows the row being read, on every
 * screen, and the pointer or keyboard focus takes over where there is one.
 */
function ServiceIndex() {
  const list = useRef<HTMLUListElement>(null)
  const near = useNear(list)
  const beside = useMedia('(min-width: 1024px)')
  const hover = useMedia('(hover: hover)')
  const reading = usePassed(list, beside ? 0.5 : 0.66)
  const [picked, setPicked] = useState<number | null>(null)
  const current = beside && hover && picked !== null ? picked : reading
  // The picture last shown stays underneath while the new one wipes over it.
  const [shown, setShown] = useState({ now: 0, before: 0 })
  if (shown.now !== current) setShown({ now: current, before: shown.now })
  const previous = shown.now === current ? shown.before : shown.now
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-14" style={{ '--pin-bg': 'var(--kv-canvas)' } as CSSProperties}>
      <h2 className="sr-only">What we build</h2>
      <div className="kv-pin-col lg:order-2 lg:col-span-6" aria-hidden>
        <div className="kv-pin-stage lg:!top-[6.5rem]">
          <div className="kv-pin-frame max-lg:!h-[clamp(240px,38svh,520px)]">
            {SERVICES.map((s, i) => (
              <div key={s.slug} className="kv-wipe" data-on={i === current || i === previous} style={{ zIndex: i === current ? 2 : i === previous ? 1 : 0, transitionDuration: i === current ? undefined : '0s' }}>
                <ServiceMedia slug={s.slug} eager={near && (beside || Math.abs(i - current) < 2)} className="h-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ul ref={list} onPointerLeave={() => setPicked(null)} onBlur={() => setPicked(null)} className="border-[var(--kv-line)] max-lg:pt-6 lg:order-1 lg:col-span-6 lg:border-t">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-b border-[var(--kv-line)]">
            <Link
              to={`/services/${s.slug}`}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPicked(i) }}
              onFocus={() => setPicked(i)}
              className="group flex items-start justify-between gap-6 py-6 sm:py-7"
            >
              <span className="min-w-0">
                <span className={`block text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.035em] transition-[color,translate] duration-300 group-hover:text-blue-600 sm:text-[2.1rem] lg:group-hover:translate-x-1 ${i === current ? 'text-blue-600' : 'text-[var(--kv-ink)]'}`}>{s.title}</span>
                <span className="mt-2 block max-w-[46ch] text-[0.9375rem] leading-relaxed text-slate-600 sm:text-base">{s.outcome}</span>
              </span>
              <ArrowUpRight className={`mt-1 h-6 w-6 shrink-0 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 ${i === current ? 'text-blue-600 max-lg:-translate-y-0.5 max-lg:translate-x-0.5' : 'text-slate-400'}`} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Services() {
  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Software & Digital Marketing Services"
        description="Web apps, mobile apps, SaaS platforms, custom business software, digital marketing, AI automation and cloud engineering. Remote projects welcome worldwide."
        path="/services"
      />
      <PageIntro
        eyebrow="Services"
        title={<>One team to design, build <span className="text-blue-600">and grow</span> your software</>}
        subtitle="Pick a service, or tell us the problem and we’ll suggest the right mix."
        actions={[{ label: 'Start a project', to: '/start-project' }, { label: 'See our work', to: '/work' }]}
      />

      <Band tone="canvas">
        <ServiceIndex />
        <p className="mt-10 text-base text-slate-600">Not sure which one fits? Start with <Link to="/services/digital-transformation" className="font-semibold text-blue-600 underline-offset-4 hover:underline">digital transformation consulting</Link>.</p>
      </Band>

      <Band tone="white">
        <SectionHead eyebrow="Ways to work with us" title="Pick the model that fits your stage" />
        <ul className="kv-rail no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {ENGAGEMENTS.map((e) => (
            <li key={e.name} className={`flex w-[80vw] max-w-[21.25rem] shrink-0 snap-start flex-col rounded-[20px] border p-6 md:w-auto md:max-w-none sm:rounded-[24px] sm:p-9 ${e.featured ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white' : 'border-[var(--kv-line)] bg-white'}`}>
              <p className={`text-[0.8125rem] font-medium ${e.featured ? 'text-blue-200' : 'text-slate-500'}`}>{e.bestFor}</p>
              <h3 className={`mt-2 text-xl font-semibold ${e.featured ? 'text-white' : 'text-[var(--kv-ink)]'}`}>{e.name}</h3>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((pt) => (
                  <li key={pt} className={`flex gap-2.5 text-[0.9375rem] ${e.featured ? 'text-slate-200' : 'text-slate-700'}`}>
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${e.featured ? 'text-blue-300' : 'text-blue-600'}`} aria-hidden />{pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Band>

      <HowWeWork tone="canvas" />

      <Band tone="white">
        <FadeIn><FaqList items={AGENCY_FAQ.slice(0, 5)} /></FadeIn>
      </Band>

      <DarkCTA title={<>Not sure where to start? <span className="text-white/70">Ask us.</span></>} subtitle="Tell us the problem in a sentence. We’ll suggest the build and send a first estimate." />
    </main>
  )
}
