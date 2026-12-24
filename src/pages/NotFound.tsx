import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { PageIntro } from '../components/site/kit'

const quickLinks = [
  { label: 'Our work', path: '/work' },
  { label: 'Services', path: '/services' },
  { label: 'About us', path: '/about' },
  { label: 'Start a project', path: '/start-project' },
]

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col bg-[var(--kv-canvas)]">
      <Seo title="Page not found" description="The page you were looking for does not exist." noindex />
      <PageIntro
        className="flex-1"
        eyebrow="Error 404"
        title="We couldn’t find that page"
        subtitle="The link may be old, or the page may have moved. Try one of these instead."
        actions={[
          { label: 'Back to home', to: '/' },
          { label: 'Contact us', to: '/contact' },
        ]}
      >
        <nav aria-label="Popular pages" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[var(--kv-line)] pt-8">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[var(--kv-ink)] underline-offset-4 hover:text-blue-600 hover:underline"
            >
              {link.label} →
            </Link>
          ))}
        </nav>
      </PageIntro>
    </main>
  )
}
