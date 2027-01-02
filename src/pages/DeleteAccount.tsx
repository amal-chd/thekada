import { useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { submitPublicForm } from '../lib/publicForms'
import Seo from '../components/Seo'
import { Band, PageIntro } from '../components/site/kit'
import { Field, INPUT } from '../components/site/ProjectForm'
import { FieldErrorContext, focusField, type FormError } from '../components/site/fieldError'
import { CONTACT } from '../data/agency'

const APPS_LIST = [
  { id: 'the-kada', name: 'The Kada App' },
  { id: 'kada-dine', name: 'Kada Dine' },
  { id: 'kada-stay', name: 'Kada Stay' },
  { id: 'sellrapp', name: 'Sellix' },
  { id: 'kada-ledger', name: 'Kada Ledger' },
  { id: 'all-apps', name: 'All my Kada accounts' },
]

/** What is deleted, what the law makes us keep, and for how long. */
const OUTCOMES = [
  { title: 'Erased within 30 days', desc: 'Personal identifiers (name, email, phone number, profile photo), sign-in credentials, device notification tokens, and everything you created, such as Kada Dine order histories, store catalogues and ledger entries, are purged from our production servers.' },
  { title: 'Kept by law, up to 7 years', desc: 'Indian GST regulations and accounting standards require us to retain transaction records, tax invoices and payment receipts. They stay in an encrypted, non-personally-identifiable archive and cannot be used for marketing or active profiling.' },
  { title: 'Anonymous statistics', desc: 'Aggregated, fully de-identified figures, such as total app sessions or crash counts, may remain in historical charts without any link to you.' },
]

const IN_APP = [
  <>Open the app and go to <strong>Settings</strong> or <strong>Profile</strong>.</>,
  <>Tap <strong>Account &amp; Security</strong>.</>,
  <>Scroll down and tap <strong>Delete Account &amp; Data</strong>.</>,
  <>Confirm with your password or fingerprint. The account is deactivated straight away.</>,
]

const BTN = 'inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-[10px] px-6 text-base font-semibold text-white transition-colors disabled:opacity-60'

export default function DeleteAccount() {
  const [selectedApp, setSelectedApp] = useState('the-kada')
  const [identifier, setIdentifier] = useState('')
  const [reason, setReason] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [error, setError] = useState<FormError>(null)
  const fail = (id: string, text: string) => { setError({ id, text }); focusField(id) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    const value = identifier.trim()
    const looksLikeEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
    const looksLikePhone = /^[+\d][\d\s-]{7,}$/.test(value)
    if (!value || (!looksLikeEmail && !looksLikePhone)) {
      return fail('del-identifier', 'Enter the email or phone number registered with the app.')
    }
    if (!confirmed) {
      return fail('confirm-check', 'Tick the box to confirm you understand this is permanent.')
    }
    setError(null)
    setIsSubmitting(true)

    try {
      const appName = APPS_LIST.find((a) => a.id === selectedApp)?.name ?? selectedApp
      const result = await submitPublicForm(
        'account_deletion_requests',
        {
          appId: selectedApp,
          appName,
          identifier: value,
          identifierType: looksLikeEmail ? 'email' : 'phone',
          reason: reason.trim() || null,
        },
        'TK-DEL',
      )
      setSubmittedId(result.id)
    } catch (err) {
      console.error('Deletion request failed:', err)
      setError({ text: 'We couldn’t record your request. Please email info@thekada.in and our DPO will action it manually.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="bg-[var(--kv-canvas)]">
      <Seo
        title="Delete Your Account"
        description="Request deletion of your account and personal data from any Kada app — Kada Dine, Kada Stay, The Kada, Sellix or Kada Ledger."
        path="/delete-account"
      />
      <PageIntro
        eyebrow="Account & data"
        title={<>Delete your account <span className="text-blue-600">and data</span></>}
        subtitle="Ask us to permanently delete your account and personal data from any Kada app. Use this form, or do it inside the app."
      />

      <Band tone="band">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 rounded-[20px] border border-[var(--kv-line)] bg-white p-5 sm:rounded-[24px] sm:p-9">
            {submittedId ? (
              <div className="kv-enter py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">Request received</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-600">
                  Your reference is <strong className="font-semibold text-[var(--kv-ink)]">{submittedId}</strong>. Please keep it.
                </p>
                <ol className="mt-7 list-decimal space-y-2.5 border-t border-[var(--kv-line)] pl-5 pt-6 text-left text-[0.9375rem] leading-relaxed text-slate-600">
                  <li>A verification email or SMS goes to <strong className="break-words font-semibold text-[var(--kv-ink)]">{identifier}</strong> within 24 hours.</li>
                  <li>Once confirmed, your profile, authentication tokens and content are queued for permanent removal.</li>
                  <li>Full removal is completed within 14 to 30 calendar days.</li>
                </ol>
                <button type="button" onClick={() => { setSubmittedId(null); setIdentifier(''); setReason(''); setConfirmed(false) }} className={`${BTN} mt-8 bg-[var(--kv-ink)] hover:bg-[#13294a]`}>Make another request</button>
              </div>
            ) : (
              <FieldErrorContext.Provider value={error}>
                <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--kv-ink)]">Request deletion</h2>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">No login needed. We verify you by your registered email or phone.</p>
                  </div>
                  {error && !error.id && (
                    <p role="alert" className="flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error.text}
                    </p>
                  )}
                  <Field label="Which app?" htmlFor="del-app">
                    <select id="del-app" className={INPUT} value={selectedApp} onChange={(e) => setSelectedApp(e.target.value)}>
                      {APPS_LIST.map((app) => <option key={app.id} value={app.id}>{app.name}</option>)}
                    </select>
                  </Field>
                  <Field label="Registered email or phone *" htmlFor="del-identifier">
                    <input id="del-identifier" type="text" className={INPUT} autoComplete="email" placeholder="Email, or phone with +91" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
                  </Field>
                  <Field label="Reason (optional)" htmlFor="del-reason">
                    <textarea id="del-reason" rows={3} className={INPUT} placeholder="Tell us what we could have done better" value={reason} onChange={(e) => setReason(e.target.value)} />
                  </Field>
                  <div className="rounded-[10px] bg-[var(--kv-band)] p-4">
                    <label htmlFor="confirm-check" className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-relaxed text-slate-700">
                      <input id="confirm-check" type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} aria-invalid={error?.id === 'confirm-check'} aria-describedby={error?.id === 'confirm-check' ? 'confirm-check-error' : undefined} className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-red-600" />
                      I confirm that requesting account deletion will permanently erase my profile information, authentication tokens, and user-generated records associated with the selected application.
                    </label>
                    {error?.id === 'confirm-check' && <p id="confirm-check-error" role="alert" className="mt-2 text-sm text-red-700">{error.text}</p>}
                  </div>
                  <button type="submit" disabled={isSubmitting} className={`${BTN} w-full bg-red-600 hover:bg-red-700`}>
                    {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Request permanent deletion <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              </FieldErrorContext.Provider>
            )}
          </div>

          <div className="min-w-0 lg:pt-4">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--kv-ink)] sm:text-[1.75rem]">What happens to your data</h2>
            <dl className="mt-5 border-t border-[var(--kv-ink)]/15">
              {OUTCOMES.map((o) => (
                <div key={o.title} className="border-b border-[var(--kv-ink)]/15 py-5">
                  <dt className="text-base font-semibold text-[var(--kv-ink)]">{o.title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate-600">{o.desc}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-[var(--kv-ink)] sm:text-[1.75rem]">Delete it inside the app</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-600">If the app is still on your phone, you don’t need this form.</p>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-slate-700 marker:font-semibold marker:text-blue-600 [&_strong]:font-semibold [&_strong]:text-[var(--kv-ink)]">
              {IN_APP.map((step, i) => <li key={i}>{step}</li>)}
            </ol>

            <p className="mt-10 border-t border-[var(--kv-ink)]/15 pt-6 text-[0.9375rem] leading-relaxed text-slate-600">
              Questions about your data, including GDPR and India’s DPDP Act? Write to our Data Protection Officer at <a href={`mailto:${CONTACT.email}`} className="font-semibold text-blue-600 hover:underline">{CONTACT.email}</a>.
            </p>
          </div>
        </div>
      </Band>
    </main>
  )
}
