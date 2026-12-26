import { Globe, Smartphone, Cloud, Megaphone, Settings, Zap, Palette, Server, Plug, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { PageIntro, Band, SectionHead, CardGrid, FaqList, DarkCTA, FadeIn } from '../components/site/kit'
import HowWeWork from '../components/site/HowWeWork'
import { SERVICES, AGENCY_FAQ, ENGAGEMENTS, type ServiceSummary } from '../data/agency'

const ICONS: Record<ServiceSummary['icon'], ReactNode> = {
  web: <Globe />, mobile: <Smartphone />, saas: <Cloud />, marketing: <Megaphone />,
  business: <Settings />, ai: <Zap />, design: <Palette />, cloud: <Server />, api: <Plug />,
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
        <SectionHead eyebrow="What we build" title="Nine services, one team" subtitle={<>Not sure which one fits? Start with <Link to="/services/digital-transformation" className="font-semibold text-blue-600 underline-offset-4 hover:underline">digital transformation consulting</Link>.</>} />
        <CardGrid
          cards={SERVICES.map((s) => ({ title: s.title, desc: s.outcome, icon: ICONS[s.icon], to: `/services/${s.slug}` }))}
        />
      </Band>

      <Band tone="white">
        <SectionHead eyebrow="Ways to work with us" title="Pick the model that fits your stage" />
        <ul className="grid gap-4 md:grid-cols-3">
          {ENGAGEMENTS.map((e) => (
            <li key={e.name} className={`flex flex-col rounded-[16px] border p-6 sm:p-7 ${e.featured ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white' : 'border-[var(--kv-line)] bg-white'}`}>
              <p className={`text-[13px] font-medium ${e.featured ? 'text-blue-200' : 'text-slate-500'}`}>{e.bestFor}</p>
              <h3 className={`mt-2 text-xl font-semibold ${e.featured ? 'text-white' : 'text-[var(--kv-ink)]'}`}>{e.name}</h3>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((pt) => (
                  <li key={pt} className={`flex gap-2.5 text-[15px] ${e.featured ? 'text-slate-200' : 'text-slate-700'}`}>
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

      <DarkCTA title={<>Not sure where to start? <span className="text-blue-400">Ask us.</span></>} subtitle="Tell us the problem in a sentence. We’ll suggest the build and send a first estimate." />
    </main>
  )
}
