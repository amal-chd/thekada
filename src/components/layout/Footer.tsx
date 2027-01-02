import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import Fold from '../site/Fold'
import { useMedia } from '../site/hooks'
import Logo from './Logo'
import { SERVICES, PRODUCTS, PARTNER_LINKS, FEATURED_WORK, CONTACT } from '../../data/agency'
import { caseStudies } from '../../data/caseStudies'
import { STORE_APPS } from '../../data/storeLinks'
import AppDownload from '../shared/AppDownload'

type FooterLink = { label: string; to: string }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: 'Services', links: [...SERVICES.slice(0, 6).map((s) => ({ label: s.title, to: `/services/${s.slug}` })), { label: 'All services', to: '/services' }] },
  { title: 'Products', links: PRODUCTS.map((p) => ({ label: p.name, to: p.to })) },
  { title: 'Work', links: [...FEATURED_WORK.filter((s) => caseStudies[s]).map((s) => ({ label: caseStudies[s].name, to: `/work/${s}` })), { label: 'All work', to: '/work' }] },
  { title: 'Partner with Kada', links: PARTNER_LINKS.map((p) => ({ label: p.name, to: p.href })) },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
      { label: 'Start a project', to: '/start-project' },
    ],
  },
]

const LEGAL: FooterLink[] = [
  { label: 'Privacy', to: '/legal/privacy' },
  { label: 'Terms', to: '/legal/terms' },
  { label: 'Refunds', to: '/legal/refunds' },
  { label: 'Cookies', to: '/legal/cookies' },
  { label: 'Delete account', to: '/delete-account' },
]

function FLink({ to, children, className = '' }: { to: string; children: string; className?: string }) {
  const cls = `inline-flex min-h-[2.75rem] items-center py-1 text-[0.9375rem] leading-snug md:min-h-0 text-slate-600 hover:text-blue-600 hover:underline underline-offset-4 transition-colors ${className}`
  return to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')
    ? <a href={to} className={cls} target={to.startsWith('http') ? '_blank' : undefined} rel={to.startsWith('http') ? 'noopener noreferrer' : undefined}>{children}</a>
    : <Link to={to} className={cls}>{children}</Link>
}

/** A list of links. On phones it folds up, so the footer is a short list of headings. */
function Column({ title, links, id }: { title: string; links: FooterLink[]; id: string }) {
  const [open, setOpen] = useState(false)
  const wide = useMedia('(min-width: 768px)')
  return (
    <div className="min-w-0 border-b border-[var(--kv-line)] md:border-0">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={id} className="flex min-h-[3.5rem] w-full items-center justify-between text-left text-base font-semibold text-[var(--kv-ink)] md:hidden">
        {title}<ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <p className="hidden text-[0.9375rem] font-semibold text-[var(--kv-ink)] md:block">{title}</p>
      <Fold open={open || wide} id={id} className="kv-fold-wide">
        <ul className="grid grid-cols-2 gap-x-6 pb-4 md:mt-3.5 md:block md:space-y-1.5 md:pb-0">
          {links.map((l) => <li key={l.label}><FLink to={l.to}>{l.label}</FLink></li>)}
        </ul>
      </Fold>
    </div>
  )
}

/** Directory-style footer, as on zapier.com. */
export default function Footer() {
  return (
    <footer className="border-t border-[var(--kv-line)] bg-[var(--kv-canvas)]">
      <div className="kv-gutter mx-auto w-full max-w-[75rem] pb-12 pt-6 md:pt-16" style={{ paddingBottom: 'max(3rem, env(safe-area-inset-bottom))' }}>
        <div className="md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-5">
          {COLUMNS.map((c, i) => <Column key={c.title} {...c} id={`footer-${i}`} />)}
        </div>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-14 md:border-t md:border-[var(--kv-line)]">
          <div>
            <p className="text-[0.9375rem] font-semibold text-[var(--kv-ink)]">Get The Kada app</p>
            <p className="mt-0.5 text-sm text-slate-500">{STORE_APPS['the-kada'].desc}</p>
          </div>
          <AppDownload app="the-kada" />
        </div>

        <div className="mt-8 border-t border-[var(--kv-line)] pt-6 md:flex md:items-center md:justify-between md:pt-8">
          <div className="grid grid-cols-2 gap-x-6 text-[0.9375rem] md:flex md:items-center">
            <FLink to={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="font-semibold whitespace-nowrap !text-[var(--kv-ink)]">{CONTACT.phone}</FLink>
            <FLink to={`https://wa.me/${CONTACT.whatsapp}`} className="font-semibold !text-[var(--kv-ink)]">WhatsApp</FLink>
            <FLink to={`mailto:${CONTACT.email}`} className="font-semibold !text-[var(--kv-ink)]">{CONTACT.email}</FLink>
            <span className="self-center text-sm text-slate-500 md:hidden">Kannur, Kerala 670001</span>
          </div>
          <p className="hidden text-sm text-slate-500 md:block">Kannur, Kerala 670001 · India</p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--kv-line)] pt-6 md:mt-8 md:flex-row md:items-center md:justify-between md:gap-4 md:border-0 md:pt-0">
          <Logo size={28} />
          <div className="text-sm text-slate-500 md:flex md:flex-wrap md:items-center md:gap-x-5">
            <div className="grid grid-cols-3 gap-x-5 min-[420px]:flex min-[420px]:flex-wrap md:order-2">
              {LEGAL.map((l) => <Link key={l.to} to={l.to} className="inline-flex min-h-[2.75rem] items-center hover:text-blue-600 md:min-h-0 md:py-1">{l.label}</Link>)}
            </div>
            <p className="mt-2 md:mt-0">© {new Date().getFullYear()} The Kada Digital Ventures Pvt Ltd</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
