import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import ContactForm from '@/components/ContactForm'
import { resolveInquiryType } from '@/lib/inquiry'
import site from '@/content/site.json'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]

export default function ContactSection() {
  const reduce = useReducedMotion()
  const [params] = useSearchParams()
  // /contact?type=acting preselects the inquiry — untrusted input stays whitelisted
  const initialType = useMemo(() => resolveInquiryType(params.get('type')), [params])

  const l = professional.links
  const s = site.socials
  const direct = [
    { label: 'email', value: site.email, href: `mailto:${site.email}`, hint: 'fastest — goes straight to me' },
    { label: 'linkedin', value: 'in/aadee-chheda', href: l.linkedin, hint: 'professional & recruiting' },
    { label: 'github', value: '@Aadee1231', href: l.github, hint: 'the code behind the builds' },
    { label: 'instagram', value: '@aadee.chheda', href: s.instagram, hint: 'stage & everyday' },
    { label: 'youtube', value: '@aadee182', href: s.youtube, hint: 'the studio’s footage' },
  ].filter((d) => d.href)

  return (
    <section className="relative border-t hu-line" aria-label="Contact form and channels">
      <div className="hu-wrap hu-section !pt-12 lg:!pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* ---- the form ---- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="hu-label text-[var(--hu-faint)]">the form</h2>
            <div className="mt-4 border border-[var(--hu-line)] bg-[var(--hu-ink-2)] p-5 sm:p-8">
              <ContactForm key={initialType} defaultCategory={initialType} />
            </div>
          </motion.div>

          {/* ---- the direct lines ---- */}
          <motion.aside
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            aria-label="Direct contact channels"
          >
            <h2 className="hu-label text-[var(--hu-faint)]">or reach me directly</h2>
            <ul className="mt-4 divide-y divide-[var(--hu-line)] border-y hu-line">
              {direct.map((d) => (
                <li key={d.label}>
                  <a
                    href={d.href}
                    {...(d.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="min-w-0">
                      <span className="hu-label block text-[var(--hu-faint)]">{d.label}</span>
                      <span className="mt-1 block truncate text-base font-medium text-[var(--hu-paper)] transition-colors group-hover:text-[var(--hu-ember)] sm:text-lg">
                        {d.value}
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="hu-faint block max-w-[11rem] text-[0.7rem] leading-snug">{d.hint}</span>
                      <span className="hu-label mt-1 inline-block text-[var(--hu-faint)] transition-transform group-hover:translate-x-1" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="hu-dim mt-6 text-sm leading-relaxed">
              Based in <span className="text-[var(--hu-paper)]">{site.location}</span> — eastern time,
              fluent in time zones. For casting, the acting résumé lives on the{' '}
              <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="text-[var(--hu-paper)] underline underline-offset-4">
                acting page
              </a>.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
