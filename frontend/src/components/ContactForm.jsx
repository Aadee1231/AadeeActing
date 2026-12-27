// src/components/ContactForm.jsx
// Shared contact form — used by /contact and embedded on the acting page.
// Posts to the Modal/FastAPI backend. `VITE_API_BASE` may be configured as the
// bare host (`https://….modal.run`), host + `/api`, or the full endpoint;
// we normalize so any of those resolve to `POST …/api/contact`.
import { useMemo, useRef, useState } from 'react'
import { toast } from 'react-hot-toast'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import site from '@/content/site.json'
import { INQUIRY_TYPES } from '@/lib/inquiry'

const apiBase = (import.meta.env.VITE_API_BASE || '').replace(/\/+$/, '')
const ENDPOINT = !apiBase
  ? null
  : apiBase.endsWith('/contact')
    ? apiBase
    : apiBase.endsWith('/api')
      ? `${apiBase}/contact`
      : `${apiBase}/api/contact`

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldCls =
  'mt-1.5 w-full rounded-none border border-[var(--hu-line)] bg-[var(--hu-ink-2)] px-4 py-3 ' +
  'text-base text-[var(--hu-paper)] placeholder:text-[var(--hu-faint)] ' +
  'focus:border-[var(--hu-paper)] focus:outline-none transition-colors'

function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-[#ff9d8a]">
      {children}
    </p>
  )
}

export default function ContactForm({ defaultCategory = 'general', showCategories = true }) {
  const [category, setCategory] = useState(
    INQUIRY_TYPES.some((t) => t.id === defaultCategory) ? defaultCategory : 'general'
  )
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const subjectTouched = useRef(false)
  const inFlight = useRef(false)
  const refs = { name: useRef(null), email: useRef(null), subject: useRef(null), message: useRef(null) }

  const preset = INQUIRY_TYPES.find((t) => t.id === category)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (k === 'subject') subjectTouched.current = true
    if (errors[k]) setErrors((er) => ({ ...er, [k]: null }))
  }

  const pickCategory = (id) => {
    setCategory(id)
    // keep subject in sync until the visitor makes it their own
    if (!subjectTouched.current || INQUIRY_TYPES.some((t) => t.subject === form.subject)) {
      subjectTouched.current = false
      setForm((f) => ({ ...f, subject: INQUIRY_TYPES.find((t) => t.id === id).subject }))
    }
  }

  const mailtoHref = useMemo(() => {
    const p = new URLSearchParams({
      subject: form.subject || preset.subject,
      body: `Hi Aadee,\n\n${form.message}\n\n— ${form.name} (${form.email})`,
    })
    return `mailto:${site.email}?${p.toString()}`
  }, [form, preset])

  function validate() {
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Your name, so I know who I’m replying to.'
    if (!EMAIL_RE.test(form.email.trim())) er.email = 'A valid email so I can actually reply.'
    if (form.message.trim().length < 10) er.message = 'A sentence or two — what should I know?'
    setErrors(er)
    const first = Object.keys(er)[0]
    if (first) refs[first].current?.focus()
    return !first
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (inFlight.current || status === 'sending') return
    if (!validate()) return

    const fd = new FormData(e.currentTarget)
    if (fd.get('company_website')) { // honeypot — pretend success, send nothing
      setStatus('sent')
      return
    }
    if (!ENDPOINT) {
      setStatus('error')
      toast.error('The form endpoint isn’t configured — email me directly instead.')
      return
    }

    inFlight.current = true
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, name: form.name.trim(), email: form.email.trim(), category }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      toast.success('Message sent — I’ll get back to you soon.')
    } catch {
      setStatus('error')
      toast.error('Couldn’t reach the server — email works too.')
    } finally {
      inFlight.current = false
    }
  }

  if (status === 'sent') {
    return (
      <div className="border border-[var(--hu-line)] bg-[var(--hu-ink-2)] p-6 sm:p-8" role="status">
        <CheckCircle2 className="h-6 w-6 text-[var(--hu-build)]" aria-hidden="true" />
        <p className="hu-display mt-4 text-lg font-semibold tracking-[0.06em]">MESSAGE&nbsp;SENT</p>
        <p className="hu-dim mt-2 text-sm leading-relaxed">
          Thanks — it’s in my inbox now. I read everything and reply to the real ones.
        </p>
        <button
          type="button"
          onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); subjectTouched.current = false }}
          className="hu-label mt-5 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:text-[var(--hu-paper)]"
        >
          send another →
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={status === 'sending'}>
      {/* what's this about — optional, preselects the subject */}
      {showCategories && (
      <fieldset>
        <legend className="hu-label text-[var(--hu-faint)]">what is this about? (optional)</legend>
        <div className="mt-3 flex flex-wrap gap-2" role="group">
          {INQUIRY_TYPES.map((t) => {
            const on = t.id === category
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => pickCategory(t.id)}
                className={`rounded-full border px-3.5 py-2 text-xs tracking-wide transition-colors ${
                  on
                    ? 'border-[var(--hu-paper)] bg-[var(--hu-paper)] font-medium text-[var(--hu-ink)]'
                    : 'border-[var(--hu-line)] text-[var(--hu-dim)] hover:border-[var(--hu-faint)] hover:text-[var(--hu-paper)]'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </fieldset>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="hu-label text-[var(--hu-dim)]">name</label>
          <input
            ref={refs.name} id="cf-name" name="name" autoComplete="name" required
            value={form.name} onChange={set('name')}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined}
            className={fieldCls} placeholder="Your name"
          />
          <FieldError id="cf-name-err">{errors.name}</FieldError>
        </div>
        <div>
          <label htmlFor="cf-email" className="hu-label text-[var(--hu-dim)]">email</label>
          <input
            ref={refs.email} id="cf-email" name="email" type="email" autoComplete="email"
            inputMode="email" required
            value={form.email} onChange={set('email')}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined}
            className={fieldCls} placeholder="you@example.com"
          />
          <FieldError id="cf-email-err">{errors.email}</FieldError>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-subject" className="hu-label text-[var(--hu-dim)]">subject</label>
        <input
          ref={refs.subject} id="cf-subject" name="subject"
          value={form.subject} onChange={set('subject')}
          className={fieldCls} placeholder={preset.subject}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className="hu-label text-[var(--hu-dim)]">message</label>
        <textarea
          ref={refs.message} id="cf-message" name="message" rows="6" required
          value={form.message} onChange={set('message')}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-err' : undefined}
          className={`${fieldCls} resize-y`} placeholder="What are we making?"
        />
        <FieldError id="cf-message-err">{errors.message}</FieldError>
      </div>

      {/* honeypot — invisible to humans, catnip for bots */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 border border-[#ff9d8a]/30 bg-[#ff9d8a]/[0.06] p-4 text-sm text-[var(--hu-paper)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9d8a]" aria-hidden="true" />
          <p className="hu-dim leading-relaxed">
            The form couldn’t reach its server just now.{' '}
            <a href={mailtoHref} className="text-[var(--hu-paper)] underline underline-offset-4">
              Email me directly
            </a>{' '}
            — your draft carries over.
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="hu-display inline-flex items-center bg-[var(--hu-paper)] px-7 py-3.5 text-[0.78rem] font-semibold tracking-[0.14em] text-[var(--hu-ink)] transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {status === 'sending' ? 'SENDING…' : 'SEND IT'}
        </button>
        <a
          href={`mailto:${site.email}`}
          className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:text-[var(--hu-paper)]"
        >
          or just email {site.email}
        </a>
      </div>
    </form>
  )
}
