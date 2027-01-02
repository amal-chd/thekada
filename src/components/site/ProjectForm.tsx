import { cloneElement, useContext, useState, type FormEvent, type ReactElement } from 'react'
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react'
import { submitProjectEnquiry } from '@/lib/publicForms'
import { CONTACT } from '../../data/agency'
import { Btn } from './kit'
import { FieldErrorContext, focusField, type FormError } from './fieldError'

export const NEEDS = [
  'Web application', 'Mobile app (iOS/Android)', 'SaaS platform', 'Digital marketing & growth',
  'Business software / ERP', 'CRM / HRM system', 'AI & automation', 'API & payments integration', 'Fix or modernise an existing app',
]
const TIMELINES = ['As soon as possible', '1–2 months', '3–6 months', 'Flexible / not sure']

export const INPUT = 'w-full rounded-[10px] border border-[var(--kv-line)] bg-white px-3.5 py-3 text-base sm:text-[0.9375rem] text-[var(--kv-ink)] placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 min-h-[3rem] aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-500/15'

/** A labelled input. When the form reports a problem with `htmlFor`, it is shown under that input. */
export function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactElement<{ 'aria-invalid'?: boolean; 'aria-describedby'?: string }> }) {
  const error = useContext(FieldErrorContext)
  const mine = error?.id === htmlFor ? error : null
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-[var(--kv-ink)]">{label}</label>
      {cloneElement(children, { 'aria-invalid': !!mine, 'aria-describedby': mine ? `${htmlFor}-error` : undefined })}
      {mine && <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-sm text-red-700">{mine.text}</p>}
    </div>
  )
}

/**
 * The one client intake form (Start a project, Contact, and the "free
 * estimate" block on every service and case-study page). Sent to
 * `contact_requests`; it lands in Kada Verse › Leads, where sales replies,
 * follows up and turns it into a client.
 */
export default function ProjectForm({ page, defaultNeeds = [] }: { page: string; defaultNeeds?: string[] }) {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', needs: defaultNeeds.filter((n) => NEEDS.includes(n)), budget: '', timeline: '', description: '' })
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<FormError>(null)

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggle = (n: string) => setForm((f) => ({ ...f, needs: f.needs.includes(n) ? f.needs.filter((x) => x !== n) : [...f.needs, n] }))

  const fail = (id: string, text: string) => { setError({ id, text }); focusField(id) }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.name.trim()) return fail('pf-name', 'Please enter your name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return fail('pf-email', 'Please enter a valid email address.')
    if (form.phone && form.phone.replace(/\D/g, '').length < 7) return fail('pf-phone', 'Please enter a valid phone or WhatsApp number, or leave it blank.')
    if (form.description.trim().length < 10) return fail('pf-desc', 'Tell us a little about the project (at least a sentence).')
    setBusy(true)
    try {
      await submitProjectEnquiry({ ...form, page })
      setDone(true)
    } catch (err) {
      console.error('Failed to submit proposal request', err)
      setError({ text: `Something went wrong sending this. Please email ${CONTACT.email} directly.` })
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-[20px] border border-[var(--kv-line)] bg-white p-8 text-center sm:rounded-[24px] sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <p className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">Thanks — we’ve got it</p>
        <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-relaxed text-slate-600">
          We reply within one working day with questions, a call slot or a first estimate. For international projects, we agree on call times that work across time zones.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Btn to="/work" variant="dark">See our work</Btn>
          <Btn to="/" variant="outline">Back to home</Btn>
        </div>
      </div>
    )
  }

  return (
    <FieldErrorContext.Provider value={error}>
    <form onSubmit={submit} noValidate className="rounded-[20px] border border-[var(--kv-line)] bg-white p-5 sm:rounded-[24px] sm:p-9">
      {error && !error.id && (
        <p role="alert" className="mb-6 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error.text}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name *" htmlFor="pf-name"><input id="pf-name" className={INPUT} value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your full name" /></Field>
        <Field label="Company (optional)" htmlFor="pf-company"><input id="pf-company" className={INPUT} value={form.company} onChange={set('company')} autoComplete="organization" placeholder="Company or project name" /></Field>
        <Field label="Email *" htmlFor="pf-email"><input id="pf-email" type="email" className={INPUT} value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" /></Field>
        <Field label="Phone / WhatsApp (optional)" htmlFor="pf-phone"><input id="pf-phone" type="tel" inputMode="tel" className={INPUT} value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="With country code" /></Field>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 text-sm font-semibold text-[var(--kv-ink)]">What do you need? <span className="font-normal text-slate-500">Pick any</span></legend>
        <div className="grid grid-cols-2 gap-2 max-sm:[&>:last-child:nth-child(odd)]:col-span-2 sm:flex sm:flex-wrap">
          {NEEDS.map((n) => {
            const on = form.needs.includes(n)
            return (
              <button
                key={n}
                type="button"
                onClick={() => toggle(n)}
                aria-pressed={on}
                className={`min-h-[2.625rem] rounded-[10px] border px-3 py-2 text-left text-[0.8125rem] font-medium leading-snug transition-colors sm:px-3.5 sm:text-sm ${on ? 'border-blue-600 bg-blue-600 text-white' : 'border-[var(--kv-line)] bg-white text-[var(--kv-ink)] hover:border-[var(--kv-ink)]'}`}
              >
                {n}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Budget (optional)" htmlFor="pf-budget">
          <input id="pf-budget" type="text" maxLength={100} className={INPUT} value={form.budget} onChange={set('budget')} placeholder="e.g. $5,000, ₹5 lakh or not sure" />
        </Field>
        <Field label="Timeline" htmlFor="pf-timeline">
          <select id="pf-timeline" className={INPUT} value={form.timeline} onChange={set('timeline')}>
            <option value="">Select a timeline</option>
            {TIMELINES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Tell us about it *" htmlFor="pf-desc">
          <textarea id="pf-desc" rows={5} className={INPUT} value={form.description} onChange={set('description')} placeholder="What should it do, who is it for, and is there anything already built?" />
        </Field>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send project details <ArrowRight className="h-4 w-4" /></>}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">No obligation. We never share your details.</p>
    </form>
    </FieldErrorContext.Provider>
  )
}
