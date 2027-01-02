import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { Container, Eyebrow, SectionTitle, FadeIn } from './kit'
import { INCLUDED, PROCESS } from '../../data/agency'

/** The four-step process and the promises that come with every project. Shared by home, services and service pages. */
export default function HowWeWork({ tone = 'white' }: { tone?: 'white' | 'canvas' | 'band' }) {
  const bg = tone === 'band' ? 'bg-[var(--kv-band)]' : tone === 'canvas' ? 'bg-[var(--kv-canvas)]' : 'bg-white'
  return (
    <section className={`${bg} py-16 sm:py-24`}>
      <Container>
        <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow block>How we work</Eyebrow>
            <SectionTitle className="mt-4">From first call to launch</SectionTitle>
          </div>
          <p className="max-w-md text-[0.9375rem] leading-relaxed text-slate-600">A fixed price before you pay, and a working build you can click through every week.</p>
        </FadeIn>

        {/* The line draws itself and the steps light up as the section scrolls by. */}
        <div className="kv-process relative mt-12 sm:mt-16">
          <div aria-hidden className="absolute bottom-10 left-[19px] top-5 w-[2px] bg-[var(--kv-line)] lg:bottom-auto lg:left-0 lg:right-0 lg:top-[19px] lg:h-[2px] lg:w-auto">
            <span className="kv-line block h-full w-full bg-blue-600" />
          </div>
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-5 lg:block">
              <span className="kv-node flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-600 bg-blue-600 text-[0.9375rem] font-semibold tabular-nums text-white" style={{ '--i': i } as CSSProperties}>{i + 1}</span>
              <div className="pt-1.5 lg:pr-4 lg:pt-7">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{step.desc}</p>
                <p className="mt-4 text-[0.9375rem] text-slate-600">You get <span className="font-semibold text-[var(--kv-ink)]">{step.output.charAt(0).toLowerCase() + step.output.slice(1)}</span></p>
              </div>
            </li>
          ))}
          </ol>
        </div>

        <ul className="mt-14 flex flex-wrap border-t border-[var(--kv-line)] pt-7 gap-x-7 gap-y-3" aria-label="Included in every project">
          {INCLUDED.map((item) => (
            <li key={item.title} className="flex items-center gap-2 text-[0.9375rem] font-medium text-[var(--kv-ink)]">
              <Check className="h-4 w-4 text-blue-600" aria-hidden /> {item.title}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
