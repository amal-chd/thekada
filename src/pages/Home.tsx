import Seo from '../components/Seo'
import { Hero, Statement, ProductStack, GetTheApps, Closing } from '../components/home/HomeSections'
import ServiceRail from '../components/home/ServiceRail'
import WorkTrack from '../components/home/WorkTrack'
import { Band, FaqList } from '../components/site/kit'
import HowWeWork from '../components/site/HowWeWork'
import PosterRail from '../components/site/PosterRail'
import { AGENCY_FAQ } from '../data/agency'
import { HOME_POSTERS } from '../data/campaigns'
import { faqLd } from '../lib/schema'

/**
 * Homepage, in the order a prospective client asks their questions:
 * what are you → do you know what you're doing (our own products) → what can you build
 * for me → who for → how does it work → can I try it → common questions → start.
 */
export default function Home() {
  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Software Development Studio in India | Remote Projects Worldwide"
        description="Web, mobile, SaaS and business software for clients worldwide, built by our team in Kannur, India. Fixed quotes, clear scopes and weekly demos."
        path="/"
        jsonLd={faqLd(AGENCY_FAQ)}
      />

      <Hero />
      <Statement />
      <ProductStack />
      <ServiceRail />
      <WorkTrack />
      <HowWeWork tone="canvas" />
      <GetTheApps />

      <PosterRail
        tone="canvas"
        posters={HOME_POSTERS}
        eyebrow="From our feed"
        title={<>Real problems, <span className="text-blue-600">solved in software</span></>}
        subtitle="Each post is a business problem we’ve built a fix for."
      />

      <Band tone="white">
        <FaqList items={AGENCY_FAQ.slice(0, 5)} title="Questions clients ask first" />
      </Band>

      <Closing />
    </main>
  )
}
