import Seo from '../components/Seo'
import { Hero, WhatWeBuild, SelectedWork, ProductsWeRun } from '../components/home/HomeSections'
import { Band, Container, DarkCTA, FaqList, FadeIn } from '../components/site/kit'
import HowWeWork from '../components/site/HowWeWork'
import PosterRail from '../components/site/PosterRail'
import { AGENCY_FAQ } from '../data/agency'
import { HOME_POSTERS } from '../data/campaigns'
import { faqLd } from '../lib/schema'

/**
 * Homepage, in the order a prospective client asks their questions:
 * what do you build → show me → do you know what you're doing (own products) →
 * how does it work → common questions → start.
 */
export default function Home() {
  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Software Development Studio in India | Remote Projects Worldwide"
        description="KadaVerse is open to remote web, mobile, SaaS and business software projects worldwide. Work directly with our Kannur, India team, with clear scopes and weekly demos."
        path="/"
        jsonLd={faqLd(AGENCY_FAQ)}
      />

      <Hero />
      <WhatWeBuild />
      <SelectedWork />
      <ProductsWeRun />

      <section className="bg-[var(--kv-ink)] py-20 sm:py-28">
        <Container>
          <FadeIn className="mx-auto max-w-4xl text-center">
            <blockquote className="font-serif-display text-[1.8rem] leading-[1.15] text-white text-balance sm:text-[2.75rem]">
              “We don’t hand over a build and disappear. We run our own platforms on the same stack we’ll use for yours.”
            </blockquote>
            <p className="mt-8 text-sm font-semibold text-white">The KadaVerse team <span className="font-normal text-slate-400">· Kannur, Kerala</span></p>
          </FadeIn>
        </Container>
      </section>

      <HowWeWork />

      <PosterRail
        tone="canvas"
        posters={HOME_POSTERS}
        eyebrow="From our feed"
        title={<>Real problems, <span className="text-blue-600">solved in software</span></>}
        subtitle="Each post is a business problem we’ve built a fix for. Tap one to see the work behind it."
      />

      <Band tone="white">
        <FaqList items={AGENCY_FAQ.slice(0, 5)} title="Questions clients ask first" />
      </Band>

      <DarkCTA
        title={<>Have an idea? <span className="text-blue-400">Let’s talk.</span></>}
        subtitle="A sentence is enough to start. We reply within one working day."
      />
    </main>
  )
}
