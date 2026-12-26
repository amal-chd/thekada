import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, CheckCircle2, AlertCircle, Mail, MapPin, Smartphone, FileText, ArrowRight, HelpCircle } from 'lucide-react'
import Container from '../components/ui/Container'
import { SpotlightCard } from '../components/ui'
import { submitPublicForm } from '../lib/publicForms'
import Seo from '../components/Seo'
import { PageIntro as PageHeader } from "../components/site/kit"

const APPS_LIST = [
  { id: 'the-kada', name: 'The Kada App' },
  { id: 'kada-dine', name: 'Kada Dine' },
  { id: 'kada-stay', name: 'Kada Stay' },
  { id: 'sellrapp', name: 'Sellix' },
  { id: 'kada-ledger', name: 'Kada Ledger' },
  { id: 'all-apps', name: 'All my Kada accounts' },
]

export default function DeleteAccount() {
  const [selectedApp, setSelectedApp] = useState('the-kada')
  const [identifier, setIdentifier] = useState('')
  const [reason, setReason] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    const value = identifier.trim()
    const looksLikeEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
    const looksLikePhone = /^[+\d][\d\s-]{7,}$/.test(value)
    if (!value || (!looksLikeEmail && !looksLikePhone)) {
      setError('Please provide a valid registered email address or phone number.')
      return
    }
    if (!confirmed) {
      setError('Please confirm that you understand the permanent nature of data deletion.')
      return
    }
    setError('')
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
      setError('We couldn’t record your request. Please email info@thekada.in and our DPO will action it manually.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Seo
        title="Delete Your Account"
        description="Request deletion of your account and personal data from any Kada app — Kada Dine, Kada Stay, The Kada, Sellix or Kada Ledger."
        path="/delete-account"
      />
    <main style={{ overflowX: 'clip' }}>
      {/* Hero Section */}
      <PageHeader
        eyebrow="Account & data"
        title={<>Delete your account <span className="text-blue-600">and data</span></>}
        subtitle={<>Ask us to permanently delete your account and personal data from any Kada app. Use this form, or do it inside the app.</>}
        topOffset={72}
      />

      {/* Main Content Grid */}
      <section className="section-white" style={{ padding: 'clamp(2.5rem, 6vw, 5.5rem) 0' }}>
        <Container>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 'clamp(1.5rem, 5vw, 3.5rem)', alignItems: 'start' }}>
            
            {/* Left Form Panel */}
            <div>
              <SpotlightCard className="card-premium" style={{ padding: 'clamp(1.25rem, 4vw, 2.5rem)', borderRadius: 16, background: '#FFFFFF', border: '1px solid var(--border)' }}>
                <AnimatePresence mode="wait">
                  {submittedId ? (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.12)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                        <CheckCircle2 size={36} />
                      </div>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.6rem' }}>Request received</h2>
                      <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                        We have your deletion request. Reference ID: <strong style={{ color: 'var(--ink)', fontFamily: 'monospace', background: 'var(--bg-soft)', padding: '0.2rem 0.5rem', borderRadius: 6 }}>{submittedId}</strong>
                      </p>
                      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 14, padding: '1.25rem', textAlign: 'left', fontSize: '0.825rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                        <strong style={{ color: '#0F172A', display: 'block', marginBottom: '0.35rem' }}>What happens next</strong>
                        1. A verification email/SMS will be sent to <strong>{identifier}</strong> within 24 hours.<br />
                        2. Once confirmed, your profile, authentication tokens, and user content will be queued for permanent removal.<br />
                        3. Full data purging is completed within <strong>14 to 30 calendar days</strong>.
                      </div>
                      <button onClick={() => { setSubmittedId(null); setIdentifier(''); setReason(''); setConfirmed(false) }} style={{ padding: '0.75rem 1.75rem', borderRadius: 12, background: 'var(--ink)', color: '#FFFFFF', fontWeight: 600, fontSize: '0.875rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                        Make another request
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                      <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.1rem' }}>
                        <h2 style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Trash2 size={20} color="#EF4444" /> Request deletion
                        </h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          No login needed. We verify you by your registered email or phone.
                        </p>
                      </div>

                      {error && (
                        <div role="alert" style={{ padding: '0.85rem 1rem', borderRadius: 12, background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <AlertCircle size={16} /> {error}
                        </div>
                      )}

                      <div>
                        <label htmlFor="del-app" style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.45rem' }}>
                          Which app?
                        </label>
                        <select id="del-app" value={selectedApp} onChange={e => setSelectedApp(e.target.value)} style={{ width: '100%', minHeight: '46px', padding: '0.75rem 1rem', borderRadius: 6, border: '1px solid var(--border)', background: '#F8FAFC', color: 'var(--ink)', fontSize: '16px', fontWeight: 600, cursor: 'pointer' }}>
                          {APPS_LIST.map(app => (
                            <option key={app.id} value={app.id}>{app.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="del-identifier" style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.45rem' }}>
                          Registered email or phone *
                        </label>
                        <input id="del-identifier" type="text" autoComplete="email" placeholder="Email, or phone with +91" value={identifier} onChange={e => setIdentifier(e.target.value)} style={{ width: '100%', minHeight: '46px', padding: '0.75rem 1rem', borderRadius: 6, border: '1px solid var(--border)', background: '#F8FAFC', color: 'var(--ink)', fontSize: '16px', transition: 'border-color 0.2s ease' }} required />
                      </div>

                      <div>
                        <label htmlFor="del-reason" style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.45rem' }}>
                          Reason (optional)
                        </label>
                        <textarea id="del-reason" placeholder="Tell us what we could have done better" value={reason} onChange={e => setReason(e.target.value)} rows={3} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 6, border: '1px solid var(--border)', background: '#F8FAFC', color: 'var(--ink)', fontSize: '16px', resize: 'vertical', fontFamily: 'inherit' }} />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#FFFBEB', border: '1px solid #FEF3C7', padding: '1rem', borderRadius: 12 }}>
                        <input type="checkbox" id="confirm-check" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} style={{ marginTop: '0.2rem', cursor: 'pointer', minWidth: 20, minHeight: 20, accentColor: '#D97706' }} />
                        <label htmlFor="confirm-check" style={{ fontSize: '0.825rem', color: '#92400E', lineHeight: 1.55, cursor: 'pointer', fontWeight: 550 }}>
                          I confirm that requesting account deletion will permanently erase my profile information, authentication tokens, and user-generated records associated with the selected application.
                        </label>
                      </div>

                      <button type="submit" disabled={isSubmitting} style={{ minHeight: '48px', padding: '0.95rem', borderRadius: 12, background: isSubmitting ? '#94A3B8' : '#DC2626', color: '#FFFFFF', fontWeight: 600, fontSize: '0.925rem', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', transition: 'all 0.2s ease', }}>
                        {isSubmitting ? 'Sending…' : 'Request permanent deletion'} <ArrowRight size={17} />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </div>

            {/* Right Information & Policy Breakdown Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Policy Highlights Card */}
              <SpotlightCard className="card-premium" style={{ padding: '2rem', borderRadius: 16, background: '#FFFFFF', border: '1px solid var(--border)' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <FileText size={20} color="#2563EB" /> What happens to your data
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    { title: 'Erased', color: '#EF4444', desc: 'Personal identifiers (Name, Email, Phone number, Profile photo), authentication credentials, device notification tokens, and all user-created content (e.g. Kada Dine order histories, store catalogs, ledger entries) are purged from active production servers within 30 days.' },
                    { title: 'Kept by law', color: '#F59E0B', desc: 'Under Indian financial laws (GST regulations) and accounting standards, transaction records, tax invoices, and payment receipts are retained securely in an encrypted, non-personally-identifiable archive for up to 7 years. These records cannot be used for marketing or active profiling.' },
                    { title: 'Anonymous statistics', color: '#3B82F6', desc: 'Aggregated, fully de-identified statistical telemetry (e.g., total app sessions or generalized crash metrics) may remain in historical charts without any link to your personal identity.' },
                  ].map(item => (
                    <div key={item.title} style={{ borderLeft: `3px solid ${item.color}`, paddingLeft: '1rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.3rem' }}>{item.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              {/* In-App Deletion Guide */}
              <SpotlightCard className="card-premium" style={{ padding: '2rem', borderRadius: 16, background: '#FFFFFF', border: '1px solid var(--border)' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Smartphone size={20} color="#10B981" /> Delete it inside the app
                </h2>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.1rem' }}>
                  If you have the app on your phone, you can delete your account there without this form:
                </p>
                <ol className="list-decimal" style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--ink)', lineHeight: 1.8, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <li>Open the app and go to <strong style={{ color: '#2563EB' }}>Settings</strong> or <strong style={{ color: '#2563EB' }}>Profile</strong>.</li>
                  <li>Tap on <strong style={{ color: '#2563EB' }}>Account &amp; Security</strong>.</li>
                  <li>Scroll down and tap <strong style={{ color: '#EF4444' }}>Delete Account &amp; Data</strong>.</li>
                  <li>Confirm with your password or fingerprint. The account is deactivated straight away.</li>
                </ol>
              </SpotlightCard>

              {/* DPO Contact Support */}
              <SpotlightCard className="card-premium" style={{ padding: '1.75rem', borderRadius: 16, background: '#F8FAFC', border: '1px solid var(--border)' }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <HelpCircle size={18} color="#64748B" /> Need help?
                </h2>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Our Data Protection Officer can help with questions about your data, including GDPR and India’s DPDP Act.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.825rem', fontWeight: 600, color: 'var(--ink)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={15} color="#2563EB" /> info@thekada.in</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={15} color="#2563EB" /> Kannur, Kerala 670001, India</span>
                </div>
              </SpotlightCard>

            </div>
          </div>
        </Container>
      </section>
    </main>
    </>
  )
}
