import { useState } from 'react'
import Button from './Button'
import {
  FORM_ENDPOINT,
  GRADE_LEVELS,
  MAX_UPLOAD_MB,
  PAYMENT,
  PAYMENT_METHODS,
  PROGRAM_OPTIONS,
  RELATIONSHIPS,
  SCHEDULES,
  SOURCES,
  needsPaymentProof,
} from '../data/enroll'
import { SITE } from '../data/site'
import { ArrowRight, Check, Facebook, Mail, MapPin, Phone, ShieldCheck } from './Icons'

const base = 'w-full rounded-xl border-[3px] bg-white px-3.5 py-2.5 font-semibold text-ink placeholder:font-normal placeholder:text-muted/60'
const input = (bad) => `${base} ${bad ? 'border-pink-dark bg-pink-tint/40' : 'border-ink'}`
const choice = (active) =>
  `flex cursor-pointer items-start gap-2.5 rounded-xl border-[3px] px-3.5 py-2.5 font-bold transition-colors ${
    active ? 'border-indigo bg-indigo-tint text-indigo-dark' : 'border-line bg-white text-ink hover:border-indigo/50'
  }`

const today = () => {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

const prettySize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

const INITIAL = {
  studentName: '',
  age: '',
  gradeLevel: '',
  school: '',
  guardianName: '',
  relationship: '',
  mobile: '',
  email: '',
  facebook: '',
  address: '',
  program: '',
  level: '',
  mode: 'Onsite',
  schedule: [],
  startDate: '',
  goal: '',
  paymentMethod: '',
  reference: '',
  privacy: false,
  photoConsent: 'No',
  emergency: false,
  signature: '',
  date: today(),
  source: '',
}

const PHONE = /^(?:\+?63|0)\s?9\d{2}[\s-]?\d{3}[\s-]?\d{4}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values, file) {
  const errors = {}

  if (!values.studentName.trim()) errors.studentName = "Please enter the student's full name."
  const age = Number(values.age)
  if (values.age === '') errors.age = 'Please enter the age.'
  else if (!Number.isFinite(age) || age < 3 || age > 99) errors.age = 'Age should be between 3 and 99.'

  if (!values.gradeLevel) errors.gradeLevel = 'Please choose a grade or year level.'
  if (!values.guardianName.trim()) errors.guardianName = "Please enter the parent or guardian's name."
  if (!values.relationship) errors.relationship = 'Please choose a relationship.'

  if (!values.mobile.trim()) errors.mobile = 'Please enter a mobile number.'
  else if (!PHONE.test(values.mobile.trim())) errors.mobile = 'Use a PH mobile number, like 0917 123 4567.'

  if (values.email.trim() && !EMAIL.test(values.email.trim())) errors.email = 'That email address does not look right.'
  if (!values.address.trim()) errors.address = 'Please enter the home address or barangay.'

  if (!values.program) errors.program = 'Please choose a program.'
  if (!values.mode) errors.mode = 'Please choose onsite or online.'
  if (!values.paymentMethod) errors.paymentMethod = 'Please choose how you will pay.'

  if (needsPaymentProof(values.paymentMethod)) {
    if (!values.reference.trim()) errors.reference = 'Enter the reference number shown on your receipt.'
    if (!file) errors.proof = 'Please attach a screenshot or photo of your payment.'
    else if (file.size > MAX_UPLOAD_MB * 1024 * 1024) errors.proof = `That file is too large. Please keep it under ${MAX_UPLOAD_MB} MB.`
    else if (!/^(image\/(png|jpe?g|webp|heic|heif)|application\/pdf)$/i.test(file.type)) errors.proof = 'Please attach a JPG, PNG, WEBP or PDF file.'
  }

  if (!values.privacy) errors.privacy = 'Please agree to the data privacy notice.'
  if (!values.emergency) errors.emergency = 'Please agree to the emergency consent.'
  if (!values.signature.trim()) errors.signature = 'Type the parent or guardian name as a signature.'
  if (!values.date) errors.date = 'Please choose the date.'

  return errors
}

function Field({ id, label, required, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-extrabold text-indigo-dark">
        {label}
        {required && <span className="text-pink-dark"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs font-semibold text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-extrabold text-pink-dark">
          {error}
        </p>
      )}
    </div>
  )
}

function GroupLabel({ id, children, required }) {
  return (
    <p id={id} className="mb-1.5 text-sm font-extrabold text-indigo-dark">
      {children}
      {required && <span className="text-pink-dark"> *</span>}
    </p>
  )
}

function Step({ number, tone, id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <div className="mb-3 flex items-center gap-2.5">
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg border-2 border-ink text-sm font-extrabold text-ink ${tone}`}>
          {number}
        </span>
        <h2 id={`${id}-title`} className="text-xl font-extrabold text-indigo-dark">
          {title}
        </h2>
      </div>
      <div className="rounded-2xl border-[3px] border-indigo bg-white p-4 shadow-hard-indigo sm:p-5">{children}</div>
    </section>
  )
}

function ErrorLine({ id, error }) {
  if (!error) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-extrabold text-pink-dark">
      {error}
    </p>
  )
}

export default function EnrollForm() {
  const [values, setValues] = useState(INITIAL)
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [qrOk, setQrOk] = useState(true)

  const online = needsPaymentProof(values.paymentMethod)

  const handle = (event) => {
    const { name, value, type, checked } = event.target

    if (type === 'checkbox' && name === 'schedule') {
      setValues((prev) => ({
        ...prev,
        schedule: checked ? [...prev.schedule, value] : prev.schedule.filter((item) => item !== value),
      }))
      return
    }

    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))

    if (name === 'paymentMethod') {
      setErrors((prev) => ({ ...prev, paymentMethod: undefined, reference: undefined, proof: undefined }))
      return
    }

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleFile = (event) => {
    const picked = event.target.files?.[0] ?? null
    setFile(picked)
    if (errors.proof) setErrors((prev) => ({ ...prev, proof: undefined }))
  }

  const handleSubmit = (event) => {
    const found = validate(values, file)
    const keys = Object.keys(found)

    if (keys.length > 0) {
      event.preventDefault()
      setErrors(found)
      setAttempted(true)
      const first = document.getElementById(keys[0])
      if (first) {
        first.focus({ preventScroll: true })
        first.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }
      return
    }

    setErrors({})
  }

  const totalErrors = Object.values(errors).filter(Boolean).length

  const thankYouUrl =
    typeof window === 'undefined'
      ? ''
      : new URL('thank-you.html', window.location.href.split('#')[0].split('?')[0]).href

  return (
    <form
      action={FORM_ENDPOINT}
      method="POST"
      encType="multipart/form-data"
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-8"
    >
      {/* FormSubmit controls */}
      <input type="hidden" name="_subject" value={`New ATC enrollment – ${values.studentName || 'student'}`} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value={thankYouUrl} />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {attempted && totalErrors > 0 && (
        <div role="alert" className="rounded-xl border-[3px] border-pink-dark bg-pink-tint px-4 py-3">
          <p className="font-extrabold text-pink-dark">
            Please check {totalErrors} field{totalErrors > 1 ? 's' : ''} below.
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">The fields that need attention are highlighted in pink.</p>
        </div>
      )}

      <Step number="1" tone="bg-yellow" id="step-student" title="Student details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="studentName" label="Student's full name" required error={errors.studentName} className="sm:col-span-2">
            <input
              id="studentName"
              name="studentName"
              type="text"
              autoComplete="name"
              placeholder="Juan Dela Cruz"
              value={values.studentName}
              onChange={handle}
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? 'studentName-error' : undefined}
              className={input(errors.studentName)}
            />
          </Field>

          <Field id="age" label="Age" required error={errors.age}>
            <input
              id="age"
              name="age"
              type="number"
              inputMode="numeric"
              min="3"
              max="99"
              placeholder="8"
              value={values.age}
              onChange={handle}
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? 'age-error' : undefined}
              className={input(errors.age)}
            />
          </Field>

          <Field id="gradeLevel" label="Grade or year level" required error={errors.gradeLevel}>
            <select
              id="gradeLevel"
              name="gradeLevel"
              value={values.gradeLevel}
              onChange={handle}
              aria-invalid={Boolean(errors.gradeLevel)}
              aria-describedby={errors.gradeLevel ? 'gradeLevel-error' : undefined}
              className={input(errors.gradeLevel)}
            >
              <option value="">Choose a level</option>
              {GRADE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </Field>

          <Field id="school" label="School" hint="Optional" className="sm:col-span-2">
            <input
              id="school"
              name="school"
              type="text"
              placeholder="Name of school"
              value={values.school}
              onChange={handle}
              className={input(false)}
            />
          </Field>
        </div>
      </Step>

      <Step number="2" tone="bg-cyan" id="step-guardian" title="Parent or guardian">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="guardianName" label="Parent or guardian's full name" required error={errors.guardianName}>
            <input
              id="guardianName"
              name="guardianName"
              type="text"
              autoComplete="name"
              placeholder="Maria Dela Cruz"
              value={values.guardianName}
              onChange={handle}
              aria-invalid={Boolean(errors.guardianName)}
              aria-describedby={errors.guardianName ? 'guardianName-error' : undefined}
              className={input(errors.guardianName)}
            />
          </Field>

          <Field id="relationship" label="Relationship to the student" required error={errors.relationship}>
            <select
              id="relationship"
              name="relationship"
              value={values.relationship}
              onChange={handle}
              aria-invalid={Boolean(errors.relationship)}
              aria-describedby={errors.relationship ? 'relationship-error' : undefined}
              className={input(errors.relationship)}
            >
              <option value="">Choose one</option>
              {RELATIONSHIPS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field id="mobile" label="Mobile number" required error={errors.mobile} hint="We text or call this number to confirm the schedule.">
            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0917 123 4567"
              value={values.mobile}
              onChange={handle}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'mobile-error' : undefined}
              className={input(errors.mobile)}
            />
          </Field>

          <Field id="email" label="Email address" hint="Optional, but useful for receipts." error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="parent@email.com"
              value={values.email}
              onChange={handle}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={input(errors.email)}
            />
          </Field>

          <Field id="facebook" label="Facebook name or Messenger link" hint="Optional. This is the fastest way for us to reply." className="sm:col-span-2">
            <input
              id="facebook"
              name="facebook"
              type="text"
              placeholder="facebook.com/your.profile"
              value={values.facebook}
              onChange={handle}
              className={input(false)}
            />
          </Field>

          <Field id="address" label="Home address or barangay" required error={errors.address} className="sm:col-span-2">
            <input
              id="address"
              name="address"
              type="text"
              autoComplete="street-address"
              placeholder="Barangay, Panabo City"
              value={values.address}
              onChange={handle}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'address-error' : undefined}
              className={input(errors.address)}
            />
          </Field>
        </div>
      </Step>

      <Step number="3" tone="bg-green" id="step-program" title="Program and schedule">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="program" label="Program" required error={errors.program}>
            <select
              id="program"
              name="program"
              value={values.program}
              onChange={handle}
              aria-invalid={Boolean(errors.program)}
              aria-describedby={errors.program ? 'program-error' : undefined}
              className={input(errors.program)}
            >
              <option value="">Choose a program</option>
              {PROGRAM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>

          <Field id="level" label="Specific subject or level" hint="Optional">
            <input
              id="level"
              name="level"
              type="text"
              placeholder="e.g. Phonics Foundation, Algebra"
              value={values.level}
              onChange={handle}
              className={input(false)}
            />
          </Field>

          <div className="sm:col-span-2">
            <GroupLabel id="mode-label" required>
              How will the student attend?
            </GroupLabel>
            <div role="radiogroup" aria-labelledby="mode-label" className="grid gap-2.5 sm:grid-cols-2">
              {['Onsite', 'Online'].map((option) => (
                <label key={option} className={choice(values.mode === option)}>
                  <input
                    type="radio"
                    name="mode"
                    value={option}
                    checked={values.mode === option}
                    onChange={handle}
                    className="mt-1 size-4 shrink-0 accent-indigo"
                  />
                  <span>
                    <span className="block">{option}</span>
                    <span className="block text-xs font-semibold text-muted">
                      {option === 'Onsite' ? 'At our center in Panabo City' : 'Live sessions over video call'}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <ErrorLine id="mode-error" error={errors.mode} />
          </div>

          <div className="sm:col-span-2">
            <GroupLabel id="schedule-label">Preferred schedule</GroupLabel>
            <div role="group" aria-labelledby="schedule-label" className="grid gap-2.5 sm:grid-cols-2">
              {SCHEDULES.map((slot) => (
                <label key={slot} className={choice(values.schedule.includes(slot))}>
                  <input
                    type="checkbox"
                    name="schedule"
                    value={slot}
                    checked={values.schedule.includes(slot)}
                    onChange={handle}
                    className="mt-1 size-4 shrink-0 accent-indigo"
                  />
                  <span className="text-sm leading-snug">{slot}</span>
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-xs font-semibold text-muted">Choose as many as you like. We will confirm the final slot with you.</p>
          </div>

          <Field id="startDate" label="Target start date" hint="Optional">
            <input
              id="startDate"
              name="startDate"
              type="date"
              value={values.startDate}
              onChange={handle}
              className={input(false)}
            />
          </Field>

          <Field id="source" label="How did you hear about us?" hint="Optional">
            <select id="source" name="source" value={values.source} onChange={handle} className={input(false)}>
              <option value="">Choose one</option>
              {SOURCES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field id="goal" label="What would you like help with?" hint="Optional. Share a goal or a concern." className="sm:col-span-2">
            <textarea
              id="goal"
              name="goal"
              rows="3"
              placeholder="e.g. My child is in Grade 2 and still guesses words."
              value={values.goal}
              onChange={handle}
              className={input(false)}
            />
          </Field>
        </div>
      </Step>

      <Step number="4" tone="bg-orange" id="step-payment" title="Payment">
        <div>
          <GroupLabel id="payment-label" required>
            How will you pay?
          </GroupLabel>
          <div role="radiogroup" aria-labelledby="payment-label" className="grid gap-2.5 sm:grid-cols-3">
            {PAYMENT_METHODS.map((method) => (
              <label key={method} className={choice(values.paymentMethod === method)}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={values.paymentMethod === method}
                  onChange={handle}
                  className="mt-1 size-4 shrink-0 accent-indigo"
                />
                <span className="text-sm leading-snug">{method}</span>
              </label>
            ))}
          </div>
          <ErrorLine id="paymentMethod-error" error={errors.paymentMethod} />
          <p className="mt-2 text-xs font-semibold text-muted">
            The exact fee is confirmed by staff before the first session. Nothing is charged on this page.
          </p>
        </div>

        {online && (
          <div className="mt-5 grid gap-4 rounded-xl border-[3px] border-dashed border-indigo bg-indigo-tint/50 p-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="mx-auto w-36 shrink-0">
              {PAYMENT.qrImage && qrOk ? (
                <img
                  src={PAYMENT.qrImage}
                  alt="ATC payment QR code"
                  width="144"
                  height="144"
                  className="h-36 w-36 rounded-lg border-2 border-ink bg-white object-contain p-1"
                  onError={() => setQrOk(false)}
                />
              ) : (
                <div className="grid h-36 w-36 place-items-center rounded-lg border-2 border-dashed border-indigo/40 bg-white p-2 text-center text-xs font-bold text-muted">
                  Payment QR coming soon
                </div>
              )}
            </div>
            <div className="text-sm font-semibold text-ink">
              <p className="text-base font-extrabold text-indigo-dark">Scan to pay</p>
              {PAYMENT.gcashNumber ? (
                <p className="mt-1">
                  GCash: <span className="font-extrabold">{PAYMENT.gcashName || SITE.name}</span> · {PAYMENT.gcashNumber}
                </p>
              ) : (
                <p className="mt-1">
                  Message us on{' '}
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-yellow decoration-2 underline-offset-4"
                  >
                    Facebook
                  </a>{' '}
                  to get the current GCash number or bank details before paying.
                </p>
              )}
              {PAYMENT.bankAccount && (
                <p className="mt-1">
                  {PAYMENT.bankName || 'Bank'}: <span className="font-extrabold">{PAYMENT.bankAccount}</span>
                </p>
              )}
              <p className="mt-2 text-xs text-muted">
                After paying, enter the reference number and attach a screenshot below.
              </p>
            </div>
          </div>
        )}

        {online && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id="reference" label="Reference number" required error={errors.reference} hint="From your GCash or bank receipt.">
              <input
                id="reference"
                name="reference"
                type="text"
                inputMode="numeric"
                placeholder="e.g. 1234567890123"
                value={values.reference}
                onChange={handle}
                aria-invalid={Boolean(errors.reference)}
                aria-describedby={errors.reference ? 'reference-error' : undefined}
                className={input(errors.reference)}
              />
            </Field>

            <Field id="proof" label="Proof of payment" required error={errors.proof} hint={`JPG, PNG or PDF, up to ${MAX_UPLOAD_MB} MB.`}>
              <input
                id="proof"
                name="proofOfPayment"
                type="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                onChange={handleFile}
                aria-invalid={Boolean(errors.proof)}
                aria-describedby={errors.proof ? 'proof-error' : undefined}
                className="block w-full cursor-pointer rounded-xl border-[3px] border-dashed border-indigo/50 bg-white px-3 py-2.5 font-semibold text-ink file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo file:px-3 file:py-1.5 file:font-extrabold file:text-white"
              />
              {file && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-green">
                  <Check className="size-3.5" />
                  {file.name} ({prettySize(file.size)})
                </p>
              )}
            </Field>
          </div>
        )}

        {!online && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-cream px-3.5 py-3 text-sm font-semibold text-ink">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-indigo" />
            Paying at the center? No upload needed — just bring the form confirmation with you.
          </p>
        )}
      </Step>

      <Step number="5" tone="bg-pink" id="step-consent" title="Consent">
        <div className="grid gap-4">
          <label className={`${choice(values.privacy)} items-start`}>
            <input
              id="privacy"
              type="checkbox"
              name="privacy"
              checked={values.privacy}
              onChange={handle}
              aria-invalid={Boolean(errors.privacy)}
              aria-describedby={errors.privacy ? 'privacy-error' : undefined}
              className="mt-1 size-4 shrink-0 accent-indigo"
            />
            <span className="text-sm font-semibold leading-relaxed">
              I agree that {SITE.name} may collect and use these details to process this enrollment, in line with the Data
              Privacy Act of 2012 (RA 10173). <span className="font-extrabold text-pink-dark">*</span>
            </span>
          </label>
          <ErrorLine id="privacy-error" error={errors.privacy} />

          <div>
            <GroupLabel id="photo-label">May we use photos or videos of the student?</GroupLabel>
            <div role="radiogroup" aria-labelledby="photo-label" className="grid gap-2.5 sm:grid-cols-2">
              {[
                { value: 'Yes', text: 'Yes, for class updates and promotions.' },
                { value: 'No', text: 'No, please keep photos private.' },
              ].map((option) => (
                <label key={option.value} className={choice(values.photoConsent === option.value)}>
                  <input
                    type="radio"
                    name="photoConsent"
                    value={option.value}
                    checked={values.photoConsent === option.value}
                    onChange={handle}
                    className="mt-1 size-4 shrink-0 accent-indigo"
                  />
                  <span className="text-sm leading-snug">{option.text}</span>
                </label>
              ))}
            </div>
          </div>

          <label className={`${choice(values.emergency)} items-start`}>
            <input
              id="emergency"
              type="checkbox"
              name="emergency"
              checked={values.emergency}
              onChange={handle}
              aria-invalid={Boolean(errors.emergency)}
              aria-describedby={errors.emergency ? 'emergency-error' : undefined}
              className="mt-1 size-4 shrink-0 accent-indigo"
            />
            <span className="text-sm font-semibold leading-relaxed">
              I allow {SITE.name} staff to give basic first aid in an emergency and to contact me using the number above.{' '}
              <span className="font-extrabold text-pink-dark">*</span>
            </span>
          </label>
          <ErrorLine id="emergency-error" error={errors.emergency} />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="signature" label="Typed signature" required error={errors.signature} hint="Type the parent or guardian name.">
              <input
                id="signature"
                name="signature"
                type="text"
                placeholder="Maria Dela Cruz"
                value={values.signature}
                onChange={handle}
                aria-invalid={Boolean(errors.signature)}
                aria-describedby={errors.signature ? 'signature-error' : undefined}
                className={`${input(errors.signature)} font-display text-lg italic`}
              />
            </Field>

            <Field id="date" label="Date" required error={errors.date}>
              <input
                id="date"
                name="date"
                type="date"
                value={values.date}
                onChange={handle}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'date-error' : undefined}
                className={input(errors.date)}
              />
            </Field>
          </div>
        </div>
      </Step>

      <div className="rounded-2xl border-[3px] border-ink bg-yellow p-4 shadow-hard sm:p-5">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-extrabold text-ink">Ready to send?</p>
            <p className="text-sm font-semibold text-ink/75">We reply within 24 hours on weekdays.</p>
          </div>
          <Button type="submit" variant="primary" className="w-full sm:w-auto">
            Submit enrollment
            <ArrowRight className="size-5" />
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border-2 border-line bg-cream p-4 text-sm font-semibold text-ink sm:p-5">
        <p className="font-extrabold text-indigo-dark">Questions before enrolling?</p>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-1.5 underline decoration-yellow decoration-2 underline-offset-4">
            <Phone className="size-4 text-indigo" />
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 underline decoration-yellow decoration-2 underline-offset-4">
            <Mail className="size-4 text-indigo" />
            {SITE.email}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-indigo" />
            {SITE.address}
          </span>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline decoration-yellow decoration-2 underline-offset-4"
          >
            <Facebook className="size-4 text-indigo" />
            Message us on Facebook
          </a>
        </div>
      </div>
    </form>
  )
}
