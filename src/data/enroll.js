import { PROGRAMS, SITE } from './site'

/**
 * Every submission is emailed here by FormSubmit — the site needs no server.
 * The FIRST submission triggers a one-time activation email from FormSubmit.
 * Open that email and click the activation link, or later forms are dropped.
 * See ENROLL.md for the full setup.
 */
export const FORM_ENDPOINT = `https://formsubmit.co/${SITE.email}`

/**
 * Payment details shown in step 4.
 * Leave a value empty ('') to hide that row.
 */
export const PAYMENT = {
  gcashName: '',
  gcashNumber: '',
  bankName: '',
  bankAccount: '',
  /** Save your QR screenshot as public/payment-qr.png, then set './payment-qr.png'. */
  qrImage: '',
}

/** FormSubmit's free plan accepts up to 10 MB per submission, so stay under it. */
export const MAX_UPLOAD_MB = 8

export const GRADE_LEVELS = [
  'Nursery / Kinder',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7 (JHS)',
  'Grade 8 (JHS)',
  'Grade 9 (JHS)',
  'Grade 10 (JHS)',
  'Grade 11–12 (SHS)',
  'College',
  'Adult learner',
]

export const RELATIONSHIPS = ['Mother', 'Father', 'Guardian', 'Grandparent', 'Other']

export const SCHEDULES = [
  'Weekday morning (8:00–11:00 AM)',
  'Weekday afternoon (1:00–5:00 PM)',
  'Saturday morning',
  'Saturday afternoon',
]

export const PAYMENT_METHODS = ['GCash', 'Bank transfer', 'Cash at the center']

export const SOURCES = ['Facebook', 'Friend or family', 'School', 'Walked past the center', 'Google search', 'Other']

export const PROGRAM_OPTIONS = PROGRAMS.map((program) => program.title)

/** Online payments need a reference number and proof of payment. */
export function needsPaymentProof(method) {
  return method === 'GCash' || method === 'Bank transfer'
}
