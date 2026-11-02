import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { ArrowUpRightIcon, Badge, Button, Card } from '@/components/ui'
import { contact } from '@/data'
import {
  ContactSubmissionError,
  isSupabaseConfigured,
  submitContactMessage,
  type ContactSubmission,
} from '@/lib/supabase'

type ContactField = keyof ContactSubmission
type ContactErrors = Partial<Record<ContactField, string>>
type Feedback = { type: 'success' | 'error'; message: string }

const emptySubmission: ContactSubmission = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateSubmission(values: ContactSubmission): ContactErrors {
  const errors: ContactErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Enter your name.'
  } else if (values.name.trim().length > 120) {
    errors.name = 'Name must be 120 characters or fewer.'
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (
    values.email.trim().length > 254 ||
    !emailPattern.test(values.email.trim())
  ) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Enter a subject.'
  } else if (values.subject.trim().length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.'
  }

  const messageLength = values.message.trim().length
  if (messageLength < 20) {
    errors.message = 'Message must be at least 20 characters.'
  } else if (messageLength > 5000) {
    errors.message = 'Message must be 5,000 characters or fewer.'
  }

  return errors
}

function getSubmissionErrorMessage(error: unknown): string {
  if (!(error instanceof ContactSubmissionError)) {
    return 'Your message could not be sent. Please try again.'
  }

  if (error.code === 'not-configured') {
    return 'Message delivery is not configured yet. Add the Supabase environment variables and restart the app.'
  }

  if (error.code === 'network') {
    return 'The contact service could not be reached. Check your connection and try again.'
  }

  return error.message
}

export function ContactSection() {
  const [values, setValues] = useState<ContactSubmission>(emptySubmission)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submissionInProgress = useRef(false)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name as ContactField
    const value = event.currentTarget.value

    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFeedback(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionInProgress.current) return

    const validationErrors = validateSubmission(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setFeedback({
        type: 'error',
        message: 'Please review the highlighted fields.',
      })
      return
    }

    submissionInProgress.current = true
    setIsSubmitting(true)
    setFeedback(null)

    try {
      await submitContactMessage(values)
      setValues({ ...emptySubmission })
      setErrors({})
      setFeedback({
        type: 'success',
        message: 'Your message has been sent. Thank you for reaching out.',
      })
    } catch (error) {
      setFeedback({ type: 'error', message: getSubmissionErrorMessage(error) })
    } finally {
      submissionInProgress.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <Section
      id="contact"
      aria-labelledby="contact-title"
      spacing="roomy"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-1/4 size-[28rem] rounded-full bg-ember/[0.045] blur-[140px]" />
        <div className="absolute -right-36 bottom-0 size-[30rem] rounded-full bg-aura/[0.055] blur-[150px]" />
        <div className="absolute inset-0 grid-field opacity-15" />
      </div>

      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="flex flex-col justify-center">
            <Badge tone="ember" dot>
              {contact.eyebrow}
            </Badge>
            <h2
              id="contact-title"
              className="mt-7 max-w-xl text-balance font-display text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[0.98] text-mist"
            >
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-fog/85 sm:text-base sm:leading-8">
              {contact.description}
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {contact.prompts.map((prompt) => (
                <li key={prompt.label} className="border-l border-ember/35 pl-4">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-mist">
                    {prompt.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-fog/70">
                    {prompt.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-md text-xs leading-5 text-fog/55">
              {contact.privacyNote}
            </p>
          </div>

          <Card
            variant="glass"
            padding="lg"
            className="rounded-2xl border-line/80 bg-surface/75 sm:p-8"
          >
            {!isSupabaseConfigured ? (
              <p
                role="status"
                className="mb-6 rounded-xl border border-ember/25 bg-ember/[0.07] px-4 py-3 text-xs leading-5 text-ember"
              >
                Message delivery is not configured in this environment. Add the
                Supabase values from <code>.env.example</code> to a local
                <code>.env</code> file to enable submissions.
              </p>
            ) : null}

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fog"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={120}
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-line bg-void/65 px-4 py-3 text-sm text-mist placeholder:text-fog/35 transition focus:border-aura/70 focus:outline-none focus:ring-2 focus:ring-aura/25 aria-[invalid=true]:border-ember/70"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-2 text-xs text-ember">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fog"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-line bg-void/65 px-4 py-3 text-sm text-mist placeholder:text-fog/35 transition focus:border-aura/70 focus:outline-none focus:ring-2 focus:ring-aura/25 aria-[invalid=true]:border-ember/70"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-2 text-xs text-ember">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fog"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full rounded-xl border border-line bg-void/65 px-4 py-3 text-sm text-mist placeholder:text-fog/35 transition focus:border-aura/70 focus:outline-none focus:ring-2 focus:ring-aura/25 aria-[invalid=true]:border-ember/70"
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="mt-2 text-xs text-ember">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fog"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={20}
                  maxLength={5000}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-line bg-void/65 px-4 py-3 text-sm leading-6 text-mist placeholder:text-fog/35 transition focus:border-aura/70 focus:outline-none focus:ring-2 focus:ring-aura/25 aria-[invalid=true]:border-ember/70"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-2 text-xs text-ember">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="md"
                  icon={<ArrowUpRightIcon className="size-4" />}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </Button>
                <p
                  role={feedback?.type === 'error' ? 'alert' : 'status'}
                  aria-live={feedback?.type === 'error' ? 'assertive' : 'polite'}
                  className={`min-h-5 text-xs leading-5 sm:max-w-[18rem] sm:text-right ${
                    feedback?.type === 'success'
                      ? 'text-emerald-300'
                      : feedback?.type === 'error'
                        ? 'text-ember'
                        : 'text-fog/55'
                  }`}
                >
                  {feedback?.message ?? ''}
                </p>
              </div>
            </form>
          </Card>
        </div>
      </Reveal>
    </Section>
  )
}