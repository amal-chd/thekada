import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ArrowRight, ArrowUpRight, Store, Building2, Bike, Briefcase, Handshake, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import { SERVICES, PRODUCTS, PARTNER_LINKS, FEATURED_WORK, CONTACT } from '../../data/agency'
import { caseStudies } from '../../data/caseStudies'
import { DARK_FIELD_PATHS, PRODUCT_LOOKS } from '../../data/productVisuals'
import Fold from '../site/Fold'
import { useExit } from '../site/hooks'

type MenuId = 'services' | 'products' | 'work'

function ProductMark({ name, logo }: { name: string; logo: string }) {
  return logo ? (
    <img src={logo} alt="" className="h-9 w-9 shrink-0 rounded-[8px] border border-slate-200 bg-white object-contain p-0.5" />
  ) : (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-blue-600 text-xs font-bold text-white">
      {name.split(' ').map((w) => w[0]).join('')}
    </span>
  )
}

function MenuItem({ to, title, desc, icon }: { to: string; title: string; desc: string; icon?: ReactNode }) {
  const inner = (
    <>
      {icon}
      <span className="min-w-0">
        <span className="block text-[0.9375rem] font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">{title}</span>
        <span className="block text-[0.8125rem] leading-snug text-slate-500">{desc}</span>
      </span>
    </>
  )
  const cls = 'group flex items-start gap-3 rounded-[8px] p-2.5 transition-colors hover:bg-[var(--kv-band)]'
  return to.startsWith('http')
    ? <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
    : <Link to={to} className={cls}>{inner}</Link>
}

function ServicesMenu() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_280px]">
      <div className="p-6">
        <p className="mb-3 px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">What we build</p>
        <div className="grid grid-cols-3 gap-1">
          {SERVICES.map((s) => (
            <MenuItem key={s.slug} to={`/services/${s.slug}`} title={s.title} desc={s.deliverables.slice(0, 2).join(' · ')} />
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between border-l border-[var(--kv-line)] bg-[var(--kv-band)] p-6">
        <div>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">Not sure yet?</p>
          <p className="font-serif-display mt-3 text-2xl leading-tight text-[var(--kv-ink)]">Tell us the problem. We’ll suggest the build.</p>
        </div>
        <Link to="/start-project" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700">
          Get a free estimate <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}

function ProductsMenu() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_280px]">
      <div className="p-6">
        <p className="mb-3 px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">Built and run by our team</p>
        <div className="grid grid-cols-2 gap-1">
          {PRODUCTS.map((p) => (
            <MenuItem key={p.name} to={p.to} title={p.name} desc={p.desc} icon={<ProductMark name={p.name} logo={p.logo} />} />
          ))}
        </div>
      </div>
      <div className="border-l border-[var(--kv-line)] bg-[var(--kv-band)] p-6">
        <p className="mb-3 px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">Partner with Kada</p>
        <div className="space-y-1">
          {PARTNER_LINKS.map((p) => (
            <MenuItem key={p.name} to={p.href} title={p.name} desc={p.desc} />
          ))}
        </div>
      </div>
    </div>
  )
}

function WorkMenu() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_280px]">
      <div className="p-6">
        <p className="mb-3 px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">Case studies</p>
        <div className="grid grid-cols-2 gap-1">
          {FEATURED_WORK.map((slug) => {
            const c = caseStudies[slug]
            return c ? <MenuItem key={slug} to={`/work/${slug}`} title={c.name} desc={c.type} icon={<ProductMark name={c.name} logo={c.logo ?? ''} />} /> : null
          })}
        </div>
      </div>
      <div className="flex flex-col justify-between border-l border-[var(--kv-line)] bg-[var(--kv-band)] p-6">
        <p className="font-serif-display text-2xl leading-tight text-[var(--kv-ink)]">Marketplaces, POS, booking and team tools we built ourselves.</p>
        <Link to="/work" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700">
          See all work <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}

const MENUS: Record<MenuId, { label: string; render: () => ReactNode }> = {
  services: { label: 'Services', render: ServicesMenu },
  products: { label: 'Products', render: ProductsMenu },
  work: { label: 'Work', render: WorkMenu },
}

const JOIN_ICONS = [<Store key="s" />, <Building2 key="b" />, <Bike key="r" />]

/** Partner sign-ups and careers — the old "Join us" menu, restored. */
function JoinUsMenu() {
  const [open, setOpen] = useState(false)
  const shown = useExit(open, 150)
  const ref = useRef<HTMLDivElement>(null)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1 rounded-[8px] border px-3 py-2 text-[0.9375rem] font-medium transition-colors ${open ? 'border-[var(--kv-ink)] text-[var(--kv-ink)]' : 'border-[var(--kv-line)] text-[var(--kv-ink)] hover:border-[var(--kv-ink)]'}`}
      >
        Join us <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {shown && (
          <div
            role="menu"
            data-open={open}
            className="kv-pop absolute right-0 top-[calc(100%+10px)] w-[20rem] rounded-[8px] border border-[var(--kv-line)] bg-white p-2 shadow-[0_24px_40px_-20px_rgba(11,27,51,0.35)]"
          >
            <p className="px-2.5 pb-1 pt-2 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-slate-500">Partner with Kada</p>
            {PARTNER_LINKS.map((p, i) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" role="menuitem" className="group flex items-start gap-3 rounded-[8px] p-2.5 hover:bg-[var(--kv-band)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-blue-50 text-blue-600 [&>svg]:h-[18px] [&>svg]:w-[18px]">{JOIN_ICONS[i]}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.9375rem] font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">{p.name}</span>
                  <span className="block text-[0.8125rem] text-slate-500">{p.desc}</span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 text-slate-300 group-hover:text-blue-600" />
              </a>
            ))}
            <div className="my-1 border-t border-[var(--kv-line)]" />
            <Link to="/become-a-partner" role="menuitem" className="group flex items-start gap-3 rounded-[8px] p-2.5 hover:bg-[var(--kv-band)]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-orange-50 text-orange-600"><Handshake className="h-[18px] w-[18px]" /></span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">Become a distributor</span>
                <span className="block text-[0.8125rem] text-slate-500">Sell Kada products in your area and earn</span>
              </span>
            </Link>
            <Link to="/careers" role="menuitem" className="group flex items-start gap-3 rounded-[8px] p-2.5 hover:bg-[var(--kv-band)]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-slate-100 text-[var(--kv-ink)]"><Briefcase className="h-[18px] w-[18px]" /></span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-semibold text-[var(--kv-ink)] group-hover:text-blue-600">Work at KadaVerse</span>
                <span className="block text-[0.8125rem] text-slate-500">Engineering, design & growth roles</span>
              </span>
            </Link>
          </div>
      )}
    </div>
  )
}

const MOBILE_GROUPS: { label: string; links: { label: string; to: string; logo?: string }[] }[] = [
  { label: 'Services', links: [...SERVICES.map((s) => ({ label: s.title, to: `/services/${s.slug}` })), { label: 'All services', to: '/services' }] },
  { label: 'Products', links: PRODUCTS.map((p) => ({ label: p.name, to: p.to, logo: p.logo })) },
  { label: 'Work', links: [...FEATURED_WORK.filter((s) => caseStudies[s]).map((s) => ({ label: caseStudies[s].name, to: `/work/${s}` })), { label: 'All work', to: '/work' }] },
  { label: 'Join us', links: [...PARTNER_LINKS.map((p) => ({ label: p.name, to: p.href })), { label: 'Become a distributor', to: '/become-a-partner' }, { label: 'Work at KadaVerse', to: '/careers' }] },
]

/** One hex colour with a little of another mixed in, as `.kv-field` does at its top edge. */
const blend = (a: string, b: string, share: number) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * share + parseInt(b.slice(i, i + 2), 16) * (1 - share)).toString(16).padStart(2, '0')).join('')

/** The colour at the very top of each page, so a phone's status bar blends into it. */
function topColour(path: string) {
  if (path === '') return '#070D20'
  const look = PRODUCT_LOOKS[path.replace('/products/', '')]
  if (!look) return '#D3E2FF'
  return blend(look.field, look.light ? '#FFFFFF' : '#04102E', 0.88)
}

function MenuLink({ to, children, className }: { to: string; children: ReactNode; className: string }) {
  return to.startsWith('http')
    ? <a href={to} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
    : <Link to={to} className={className}>{children}</Link>
}

const row = (i: number) => ({ '--i': i }) as CSSProperties

/** Full-screen menu for phones and tablets. The actions sit at the bottom, where the thumb is. */
function PhoneMenu({ open, onPick }: { open: boolean; onPick: () => void }) {
  const [group, setGroup] = useState<string | null>(null)
  return (
    <div
      id="phone-menu"
      data-open={open}
      // A link to the page you are on changes nothing in the router, so close on any pick.
      onClick={(e) => { if ((e.target as HTMLElement).closest('a')) onPick() }}
      className="kv-menu fixed inset-x-0 flex flex-col bg-white lg:hidden"
    >
      <nav aria-label="Menu" className="kv-gutter min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6 pt-1">
        {MOBILE_GROUPS.map((g, i) => {
          const isOpen = group === g.label
          return (
            <div key={g.label} className="kv-menu-row border-b border-[var(--kv-line)]" style={row(i)}>
              <button
                type="button"
                onClick={() => setGroup(isOpen ? null : g.label)}
                aria-expanded={isOpen}
                aria-controls={`menu-${i}`}
                className="flex min-h-[3.75rem] w-full items-center justify-between py-3 text-left text-[1.6rem] font-semibold tracking-[-0.035em] text-[var(--kv-ink)]"
              >
                {g.label}
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} aria-hidden />
              </button>
              <Fold open={isOpen} id={`menu-${i}`}>
                <ul className="grid grid-cols-1 gap-x-3 pb-5 min-[360px]:grid-cols-2">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <MenuLink to={l.to} className="flex min-h-[3rem] items-center gap-3 rounded-[10px] py-2 pr-2 text-[0.9375rem] font-medium leading-tight text-slate-700 active:text-blue-600">
                        {l.logo !== undefined && <ProductMark name={l.label} logo={l.logo} />}
                        {l.label}
                      </MenuLink>
                    </li>
                  ))}
                </ul>
              </Fold>
            </div>
          )
        })}
        {[{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }].map((l, i) => (
          <Link key={l.to} to={l.to} className="kv-menu-row flex min-h-[3.75rem] items-center border-b border-[var(--kv-line)] py-3 text-[1.6rem] font-semibold tracking-[-0.035em] text-[var(--kv-ink)] last:border-0" style={row(MOBILE_GROUPS.length + i)}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="kv-menu-row kv-gutter flex shrink-0 gap-2.5 border-t border-[var(--kv-line)] pt-3" style={{ ...row(MOBILE_GROUPS.length + 2), paddingBottom: 'max(.85rem, env(safe-area-inset-bottom))' }}>
        <Link to="/start-project" className="flex min-h-[3.25rem] flex-1 items-center justify-center rounded-[14px] bg-blue-600 text-base font-semibold text-white active:bg-blue-700">Start a project</Link>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[var(--kv-band)] text-[var(--kv-ink)]"><MessageCircle className="h-5 w-5" /></a>
        <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} aria-label={`Call ${CONTACT.phone}`} className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[var(--kv-band)] text-[var(--kv-ink)]"><Phone className="h-5 w-5" /></a>
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState<MenuId | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<MenuId>('services')
  const menuShown = useExit(!!open, 150)
  const phoneMenuShown = useExit(mobileOpen, 220)
  const closeTimer = useRef<number | undefined>(undefined)
  const location = useLocation()
  if (open && open !== menu) setMenu(open)

  useEffect(() => {
    const root = document.documentElement
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      // On phones the header gives its space back on the way down (touch.css).
      if (y < 160) delete root.dataset.head
      else if (Math.abs(y - last) < 8) return
      else if (y > last) root.dataset.head = 'hidden'
      else delete root.dataset.head
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); delete root.dataset.head }
  }, [])

  useEffect(() => {
    setOpen(null)
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMobileOpen(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const enter = (id: MenuId) => { window.clearTimeout(closeTimer.current); setOpen(id) }
  const leave = () => { closeTimer.current = window.setTimeout(() => setOpen(null), 120) }

  const path = location.pathname.replace(/\/$/, '')
  // At the top of a page the header sits on the page's own colour.
  const solid = scrolled || !!open || mobileOpen
  const onField = !solid && (path === '' || DARK_FIELD_PATHS.includes(path))
  const colour = solid ? '#FFFFFF' : topColour(path)
  useEffect(() => {
    // Chrome reads the meta tag; Safari tints its bars from the page background.
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', colour)
    document.body.style.setProperty('background-color', colour)
  }, [colour])
  const active = (prefix: string) => path === prefix || path.startsWith(prefix + '/')

  return (
    <header
      className={`kv-header fixed inset-x-0 top-0 z-[100] border-b ${
        solid ? 'border-[var(--kv-line)] bg-white' : 'border-transparent bg-transparent'
      } ${onField ? 'kv-header-on-field' : ''}`}
      onMouseLeave={leave}
    >
      <div className="kv-gutter mx-auto flex h-full w-full max-w-[82.5rem] items-center gap-6">
        <Logo size={32} variant={onField ? 'light' : !solid && PRODUCT_LOOKS[path.replace('/products/', '')] ? 'ink' : 'dark'} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {(Object.keys(MENUS) as MenuId[]).map((id) => (
            <button
              key={id}
              type="button"
              onMouseEnter={() => enter(id)}
              onClick={() => setOpen(open === id ? null : id)}
              aria-expanded={open === id}
              className={`inline-flex items-center gap-1 rounded-[8px] px-3 py-2 text-[0.9375rem] font-medium transition-colors ${
                open === id || active(`/${id}`) ? 'text-blue-600' : 'text-[var(--kv-ink)] hover:text-blue-600'
              }`}
            >
              {MENUS[id].label}
              <ChevronDown className={`h-4 w-4 transition-transform ${open === id ? 'rotate-180' : ''}`} />
            </button>
          ))}
          <Link
            to="/about"
            onMouseEnter={() => setOpen(null)}
            className={`rounded-[8px] px-3 py-2 text-[0.9375rem] font-medium ${active('/about') ? 'text-blue-600' : 'text-[var(--kv-ink)] hover:text-blue-600'}`}
          >
            About
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex" onMouseEnter={() => setOpen(null)}>
          <Link to="/contact" className="rounded-[8px] px-3 py-2 text-[0.9375rem] font-medium text-[var(--kv-ink)] hover:text-blue-600">
            Contact
          </Link>
          <JoinUsMenu />
          <Link
            to="/start-project"
            className="kv-header-cta inline-flex items-center gap-1.5 rounded-[10px] bg-blue-600 px-4 py-2.5 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Start a project
          </Link>
        </div>

        <button
          type="button"
          className="kv-header-burger -mr-2.5 ml-auto flex h-11 w-11 items-center justify-center rounded-[10px] text-[var(--kv-ink)] transition-colors hover:bg-slate-100 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="phone-menu"
        >
          <span aria-hidden className="kv-burger" />
        </button>
      </div>

      {/* Desktop mega menu */}
      {menuShown && (
        <div
          key={menu}
          data-open={!!open}
          onMouseEnter={() => enter(menu)}
          className="kv-pop absolute inset-x-0 top-full hidden border-b border-[var(--kv-line)] bg-white shadow-[0_24px_40px_-24px_rgba(11,27,51,0.25)] lg:block"
        >
          <div className="kv-gutter mx-auto w-full max-w-[82.5rem]">{MENUS[menu].render()}</div>
        </div>
      )}

      {phoneMenuShown && <PhoneMenu open={mobileOpen} onPick={() => setMobileOpen(false)} />}
    </header>
  )
}
