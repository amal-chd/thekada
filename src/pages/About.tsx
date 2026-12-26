import Seo from '../components/Seo'
import { PageIntro, Band, SplitFeature, DarkCTA, Container, SectionHead, FadeIn } from '../components/site/kit'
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

      <section className="border-y border-[var(--kv-line)] bg-[var(--kv-canvas)]">
        <Container>
          <ol className="grid grid-cols-2 lg:grid-cols-4">
            {STORY.map((s, i) => (
              <li key={i} className="border-[var(--kv-line)] py-8 pr-4 lg:px-6 first:lg:pl-0 [&:not(:last-child)]:lg:border-r">
                <p className="text-3xl font-semibold tracking-[-0.03em] text-blue-600">{s.year}</p>
                <p className="mt-1.5 text-[15px] font-medium text-[var(--kv-ink)]">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Band tone="white">
        <SectionHead eyebrow="Why clients pick us" title="An agency that lives with its own code" />
        <ul className="grid gap-px overflow-hidden rounded-[16px] border border-[var(--kv-line)] bg-[var(--kv-line)] sm:grid-cols-2">
          {WHY_US.map((w, i) => (
            <li key={w.title} className="bg-white">
              <FadeIn delay={(i % 2) * 0.05} className="h-full p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-[var(--kv-ink)]">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{w.desc}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Band>

      <DarkCTA
        title={<>Built in Kannur. <span className="text-blue-400">Open worldwide.</span></>}
        subtitle="You work directly with the people building your product, with written updates and weekly demos in your time zone."
        secondary={{ label: 'Careers', to: '/careers' }}
      />
    </main>
  )
}
