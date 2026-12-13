import Seo, { SITE_URL } from '../../components/Seo'
import { Band, PageIntro } from '../../components/site/kit'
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
        <div className="mx-auto max-w-[850px]">
          <h2 className="font-serif-display mb-6 text-3xl tracking-tight text-[var(--kv-ink)] sm:text-4xl">Three ways to play</h2>
          <PuzlumeShot className="aspect-[16/12] sm:aspect-[16/10]" />
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {puzlume.screens.map(({ label, description }) => (
              <section key={label}>
                <h3 className="font-semibold text-[var(--kv-ink)]">{label}</h3>
                <p className="mt-1 text-slate-600">{description}</p>
              </section>
            ))}
          </div>
        </div>
      </Band>
    </main>
  )
}
