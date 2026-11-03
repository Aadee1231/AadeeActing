// Inquiry categories shared by the contact form and /contact?type= deep links.
export const INQUIRY_TYPES = [
  { id: 'general', label: 'Just saying hi', subject: 'Hello from aadeec.com' },
  { id: 'engineering', label: 'Engineering / internships', subject: 'Engineering opportunity' },
  { id: 'acting', label: 'Acting / casting', subject: 'Acting & casting inquiry' },
  { id: 'collaboration', label: 'Creator collab', subject: 'Collaboration idea' },
  { id: 'venture', label: 'Software / venture', subject: 'Project or venture inquiry' },
]

// Whitelisted aliases — anything unrecognized falls back to 'general'.
const TYPE_ALIASES = {
  general: 'general', hello: 'general',
  engineering: 'engineering', work: 'engineering', internship: 'engineering', professional: 'engineering',
  acting: 'acting', casting: 'acting', performance: 'acting',
  collaboration: 'collaboration', create: 'collaboration', content: 'collaboration', creator: 'collaboration',
  venture: 'venture', software: 'venture', startup: 'venture', entrepreneurship: 'venture',
}
export const resolveInquiryType = (raw) => TYPE_ALIASES[(raw || '').toLowerCase()] || 'general'
