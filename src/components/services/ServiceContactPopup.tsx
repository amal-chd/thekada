import { useState, useEffect, useRef, type FormEvent, type PointerEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { X, CheckCircle2, MessageCircle, Loader2, AlertCircle, ArrowRight } from 'lucide-react'
import { submitProjectEnquiry } from '@/lib/publicForms'
import { servicePages, serviceAliases } from '../../data/servicePages'
import { CONTACT } from '../../data/agency'
import { Field, INPUT } from '../site/ProjectForm'
import { FieldErrorContext, focusField, type FormError } from '../site/fieldError'

const SERVICE_OPTIONS = [
  'Web application',
  'Mobile app (iOS/Android)',
  'SaaS platform',
  'Business software / ERP',
  'AI & automation',
  'Digital marketing & growth',
  'API & payments integration',
  'Fix or modernise an existing app',
  'UI/UX design',
  'Cloud & DevOps',
  'Other / General enquiry',
]

const SERVICE_NEED: Record<string, string> = {
  'web-development': 'Web application',
  'mobile-development': 'Mobile app (iOS/Android)',
  'saas-development': 'SaaS platform',
  'business-automation': 'AI & automation',
  'enterprise-software': 'Business software / ERP',
  'api-integrations': 'API & payments integration',
  'digital-transformation': 'Fix or modernise an existing app',
  'digital-marketing': 'Digital marketing & growth',
  'ui-ux-design': 'UI/UX design',
  'cloud-devops': 'Cloud & DevOps',
}

/** Short, natural service names for the popup heading ("Have a web app project in mind?"). */
const SERVICE_SHORT: Record<string, string> = {
  'web-development': 'web app',
  'mobile-development': 'mobile app',
  'saas-development': 'SaaS',
  'business-automation': 'automation',
  'enterprise-software': 'business software',
  'ui-ux-design': 'design',
  'api-integrations': 'integration',
  'cloud-devops': 'cloud',
  'digital-transformation': 'digital',
  'digital-marketing': 'marketing',
}

/** The handle on the phone sheet: pull it down to close. Sits directly inside the sheet. */
function Grip({ onClose }: { onClose: () => void }) {
  const from = useRef<number | null>(null)
  const pull = (e: PointerEvent<HTMLElement>, y: number, settle = false) =>
    e.currentTarget.parentElement?.setAttribute('style', `transform: translateY(${y}px); transition: ${settle ? 'transform .3s cubic-bezier(.16, 1, .3, 1)' : 'none'}`)
  const end = (e: PointerEvent<HTMLElement>) => {
    if (from.current === null) return
    const pulled = e.clientY - from.current
    from.current = null
    if (e.type === 'pointerup' && pulled > 90) onClose()
    else pull(e, 0, true)
  }
  return (
    <div
      aria-hidden
      className="sticky top-0 z-10 flex h-8 cursor-grab touch-none items-center justify-center bg-white sm:hidden"
      onPointerDown={(e) => { from.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => { if (from.current !== null) pull(e, Math.max(0, e.clientY - from.current)) }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <span className="h-1.5 w-10 rounded-full bg-slate-300" />
    </div>
  )
}

export default function ServiceContactPopup() {
  const { pathname } = useLocation()
  const isServicePage = pathname === '/services' || pathname.startsWith('/services/')

  // Extract service slug if on a detail page
  const rawSlug = pathname.startsWith('/services/')
    ? pathname.replace(/^\/services\/?/, '').split('/')[0]
    : ''
  const slug = rawSlug ? (serviceAliases[rawSlug] ?? rawSlug) : ''
  const serviceConfig = slug ? servicePages[slug] : undefined

  // Declarative default need without setState-in-effect
  const defaultNeed = (slug && SERVICE_NEED[slug]) || 'Web application'
  const [selectedNeed, setSelectedNeed] = useState<string | null>(null)
  const currentNeed = selectedNeed ?? defaultNeed

  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<FormError>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const fail = (id: string, text: string) => { setError({ id, text }); focusField(id) }

  // Scroll detection trigger
  useEffect(() => {
    if (!isServicePage) return

    // Check if dismissed or submitted in this session
    try {
      const dismissed = sessionStorage.getItem('tk_service_contact_popup_dismissed')
      if (dismissed === 'true') return
    } catch {
      // Storage unavailable or disabled
    }

    let triggered = false

    const handleScroll = () => {
      if (triggered) return

      const scrollY = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollY / docHeight : 0

      // Offer help once the visitor has read most of the page, not on the first scroll
      if (scrollY > 1200 && progress > 0.55) {
        // Not while they are already at, or typing in, the estimate form on the page.
        const form = document.getElementById('estimate')
        if (form && (form.contains(document.activeElement) || form.getBoundingClientRect().top < window.innerHeight)) return
        triggered = true
        setIsOpen(true)
        window.removeEventListener('scroll', handleScroll)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isServicePage, pathname])

  // Dismiss handler
  const handleClose = () => {
    setIsOpen(false)
    try {
      sessionStorage.setItem('tk_service_contact_popup_dismissed', 'true')
    } catch {
      // Storage unavailable
    }
  }

  // Move focus into the dialog, keep Tab inside it, close on Escape, and give focus back after
  useEffect(() => {
    if (!isOpen) return
    const before = document.activeElement as HTMLElement | null
    dialogRef.current?.focus({ preventScroll: true })
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return handleClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea')]
      const first = items[0]
      const last = items[items.length - 1]
      const at = document.activeElement
      if (e.shiftKey && (at === first || at === dialogRef.current)) { e.preventDefault(); last?.focus() }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first?.focus() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      before?.focus?.({ preventScroll: true })
    }
  }, [isOpen])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!form.name.trim()) {
      return fail('popup-name', 'Please enter your name.')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return fail('popup-email', 'Please enter a valid email address.')
    }
    if (!form.phone.trim()) {
      return fail('popup-phone', 'Please enter your phone or WhatsApp number.')
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      return fail('popup-phone', 'Please enter a valid phone or WhatsApp number (with area/country code).')
    }

    setIsSubmitting(true)
    try {
      const desc =
        form.message.trim() ||
        `Service enquiry from scroll popup on ${pathname} (Interested in: ${currentNeed})`

      await submitProjectEnquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: '',
        needs: [currentNeed],
        budget: '',
        timeline: 'Flexible / not sure',
        description: desc,
        page: `popup:${pathname}`,
      })

      setIsSuccess(true)
      try {
        sessionStorage.setItem('tk_service_contact_popup_dismissed', 'true')
      } catch {
        // Storage unavailable
      }
    } catch (err) {
      console.error('Failed to submit popup contact enquiry', err)
      setError({ text: `Something went wrong sending this. Please email ${CONTACT.email} directly.` })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isServicePage || !isOpen) return null

  const whatsappMessage = encodeURIComponent(
    `Hi KadaVerse, I’d like to discuss a project (${serviceConfig?.eyebrowLabel ?? 'services'}).`
  )

  return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-contact-popup-title"
        className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-5"
      >
        {/* Backdrop */}
        <div onClick={handleClose} className="kv-scrim fixed inset-0 bg-slate-900/60" />

        {/* Modal Container */}
        <div
          ref={dialogRef}
          tabIndex={-1}
          data-lenis-prevent
          className="kv-dialog relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[24px] border sm:rounded-[16px] border-[var(--kv-line)] bg-white shadow-2xl !outline-none"
        >
          <Grip onClose={handleClose} />
          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact popup"
            className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-[10px] text-slate-500 transition-colors hover:bg-[var(--kv-band)] hover:text-[var(--kv-ink)]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="px-6 pb-6 pt-2 sm:p-7">
            {isSuccess ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 id="service-contact-popup-title" className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">Thanks — we’ve got it</h2>
                <p className="mx-auto mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-slate-600">We reply within one working day with questions, a call slot or a first estimate.</p>
                <button type="button" onClick={handleClose} className="mt-6 inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[var(--kv-ink)] px-5 text-[0.9375rem] font-semibold text-[var(--kv-ink)] transition-colors hover:bg-[var(--kv-ink)] hover:text-white">Close</button>
              </div>
            ) : (
              <FieldErrorContext.Provider value={error}>
                <h2 id="service-contact-popup-title" className="pr-10 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[var(--kv-ink)]">
                  {serviceConfig && SERVICE_SHORT[slug] ? `Have ${/^[aeiou]/i.test(SERVICE_SHORT[slug]) ? 'an' : 'a'} ${SERVICE_SHORT[slug]} project in mind?` : 'Have a project in mind?'}
                </h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">Tell us what you need. We reply within one working day.</p>

                {error && !error.id && (
                  <p role="alert" className="mt-4 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error.text}
                  </p>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Your name *" htmlFor="popup-name">
                    <input id="popup-name" className={INPUT} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                  </Field>
                  <Field label="Email *" htmlFor="popup-email">
                    <input id="popup-email" type="email" className={INPUT} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                  </Field>
                  <Field label="Phone / WhatsApp *" htmlFor="popup-phone">
                    <input id="popup-phone" type="tel" inputMode="tel" className={INPUT} autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="With country code" />
                  </Field>
                  <Field label="What do you need?" htmlFor="popup-need">
                    <select id="popup-need" className={INPUT} value={currentNeed} onChange={(e) => setSelectedNeed(e.target.value)}>
                      {SERVICE_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Tell us about it (optional)" htmlFor="popup-message">
                      <textarea id="popup-message" rows={2} className={INPUT} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What should it do, and who is it for?" />
                    </Field>
                  </div>
                  <button type="submit" disabled={isSubmitting} className="inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-[10px] bg-blue-600 px-6 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 sm:col-span-2">
                    {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Get a free estimate <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
                <p className="mt-4 text-center text-sm text-slate-600">
                  Prefer to talk? <a href={`https://wa.me/${CONTACT.whatsapp}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
                </p>
              </FieldErrorContext.Provider>
            )}
          </div>
        </div>
      </div>
  )
}
