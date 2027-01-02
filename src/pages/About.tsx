import type { CSSProperties } from 'react'
import Seo from '../components/Seo'
import { PageIntro, Band, SplitFeature, DarkCTA, SectionHead, FadeIn } from '../components/site/kit'
import { WebShot } from '../components/site/media'
import { SHOTS, WHY_US } from '../data/agency'

const STORY = [
  { year: '2023', text: 'Founded in Kannur, Kerala' },
  { year: '2024', text: 'First versions of Kada Dine and Kada Ledger' },
  { year: '2024', text: 'Client software practice opens' },
  { year: '2025', text: 'Sellix and Kada Stay join the lineup' },
]

export default function About() {
  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="About Us"
        description="KadaVerse is a product and software engineering team in Kannur, India, open to remote client projects worldwide."
        path="/about"
      />
      <PageIntro
        eyebrow="About KadaVerse"
        title={<>We build software that <span className="text-blue-600">runs businesses</span></>}
        subtitle="A product company that also builds for clients — so your project gets the same care as our own apps."
        actions={[{ label: 'Start a project', to: '/start-project' }, { label: 'See our work', to: '/work' }]}
      />

      <Band tone="white">
        <SplitFeature
          eyebrow="Our story"
          title="Started by building for our own town"
          body={
            <>
              <p>KadaVerse began in Kannur, giving local restaurants, shops and stays the software big chains take for granted. That became the Kada platform: ordering, delivery, a restaurant POS, stays and a rider app.</p>
              <p className="mt-4">Running those products taught us what breaks at peak hour and what makes people actually use an app. Now we bring that to businesses that need their own.</p>
            </>
          }
          actions={[{ label: 'See what we’ve built', to: '/work' }]}
          media={<WebShot src={SHOTS.webHome} url="order.thekada.in" alt="The Kada — the platform we built and run" />}
        />
      </Band>

      <Band tone="band">
        <h2 className="sr-only">How we got here</h2>
        <div className="kv-process relative">
          <div aria-hidden className="absolute bottom-6 left-[7px] top-2 w-[2px] bg-[var(--kv-ink)]/10 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[7px] lg:h-[2px] lg:w-auto">
            <span className="kv-line block h-full w-full bg-blue-600" />
          </div>
          <ol className="grid gap-9 lg:grid-cols-4 lg:gap-8">
            {STORY.map((s, i) => (
              <li key={i} className="relative pl-10 lg:pl-0 lg:pt-10">
                <span aria-hidden className="kv-node absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-blue-600 bg-blue-600 lg:top-0" style={{ '--i': i } as CSSProperties} />
                <p className="text-[2.5rem] font-semibold leading-none tracking-[-0.045em] text-[var(--kv-ink)] sm:text-[3.25rem]">{s.year}</p>
                <p className="mt-3 max-w-[22ch] text-base leading-snug text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      <Band tone="white">
        <SectionHead eyebrow="Why clients pick us" title="An agency that lives with its own code" />
        <ul className="grid gap-x-14 sm:grid-cols-2">
          {WHY_US.map((w) => (
            <li key={w.title} className="border-t border-[var(--kv-line)]">
              <FadeIn className="py-7 sm:py-9">
                <h3 className="text-xl font-semibold tracking-[-0.025em] sm:text-2xl text-[var(--kv-ink)]">{w.title}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">{w.desc}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Band>

      <DarkCTA
        title={<>Built in Kannur. <span className="text-white/70">Open worldwide.</span></>}
        subtitle="You work directly with the people building your product, with written updates and weekly demos in your time zone."
        secondary={{ label: 'Careers', to: '/careers' }}
      />
    </main>
  )
}
