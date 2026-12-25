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
          <p className="max-w-md text-[15px] leading-relaxed text-slate-600">A fixed price before you pay, and a working build you can click through every week.</p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[16px] border border-[var(--kv-line)] bg-[var(--kv-line)] sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="flex flex-col bg-white p-6 sm:p-7">
                <span className="text-sm font-semibold tabular-nums text-blue-600">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-[var(--kv-ink)]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{step.desc}</p>
                <p className="mt-auto pt-6 text-[13px] text-slate-500">You get <span className="font-medium text-[var(--kv-ink)]">{step.output.charAt(0).toLowerCase() + step.output.slice(1)}</span></p>
              </li>
            ))}
          </ol>
        </FadeIn>

        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3" aria-label="Included in every project">
          {INCLUDED.map((item) => (
            <li key={item.title} className="flex items-center gap-2 text-[15px] font-medium text-[var(--kv-ink)]">
              <Check className="h-4 w-4 text-blue-600" aria-hidden /> {item.title}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
