import Seo, { SITE_URL } from '../../components/Seo'
import { Band, DarkCTA, PageIntro } from '../../components/site/kit'
import { PuzlumeShot } from '../../components/site/media'
import { puzlume } from '../../data/puzlume'
import { breadcrumbLd } from '../../lib/schema'

export default function Puzlume() {
  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Puzlume: Triple Puzzle Zen"
        description={puzlume.description}
        path={puzlume.path}
        image={`${SITE_URL}${puzlume.logo}`}
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Products', path: '/work#products' }, { name: puzlume.name, path: puzlume.path }])}
      />
      <PageIntro
        eyebrow="Mobile puzzle game"
        title={
          <span className="flex flex-wrap items-center justify-center gap-4">
            <img src={puzlume.logo} width={72} height={72} alt="" className="h-14 w-14 rounded-2xl sm:h-[72px] sm:w-[72px]" />
            {puzlume.name}
          </span>
        }
        subtitle={puzlume.description}
        actions={[
          { label: 'Get it on Google Play', to: puzlume.playStore },
          { label: 'See more products', to: '/work#products' },
        ]}
      />
      <Band tone="band">
        <div className="mx-auto max-w-[900px]">
          <h2 className="font-serif-display mb-8 text-center text-3xl text-[var(--kv-ink)] sm:text-[2.6rem]">Three ways to play</h2>
          <PuzlumeShot className="aspect-[16/12] sm:aspect-[16/10]" />
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {puzlume.screens.map(({ label, description }) => (
              <section key={label} className="border-t border-[var(--kv-ink)]/20 pt-4">
                <h3 className="text-lg font-semibold text-[var(--kv-ink)]">{label}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{description}</p>
              </section>
            ))}
          </div>
        </div>
      </Band>
      <DarkCTA
        title={<>Want an app <span className="text-blue-400">people come back to?</span></>}
        subtitle="We design and build mobile games and apps for iOS and Android, and handle the store launch for you."
        secondary={{ label: 'Mobile app development', to: '/services/mobile-development' }}
      />
    </main>
  )
}
