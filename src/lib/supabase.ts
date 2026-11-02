export interface ContactSubmission {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactSubmissionErrorCode =
  | 'not-configured'
  | 'network'
  | 'request-failed'

export class ContactSubmissionError extends Error {
  readonly code: ContactSubmissionErrorCode
  readonly status?: number

  constructor(code: ContactSubmissionErrorCode, message: string, status?: number) {
    super(message)
    this.name = 'ContactSubmissionError'
    this.code = code
    this.status = status
  }
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/**
 * The anon key is intentionally public. The service-role key must never be
 * used in frontend code or committed to this repository.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

const contactEndpoint = supabaseUrl
  ? `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/contact_messages`
  : null

export async function submitContactMessage(
  submission: ContactSubmission,
  signal?: AbortSignal,
): Promise<void> {
  if (!contactEndpoint || !supabaseAnonKey) {
    throw new ContactSubmissionError(
      'not-configured',
      'Supabase contact configuration is missing.',
    )
  }

  let response: Response

  try {
    response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: submission.name.trim(),
        email: submission.email.trim(),
        subject: submission.subject.trim(),
        message: submission.message.trim(),
      }),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }

    throw new ContactSubmissionError(
      'network',
      'The contact service could not be reached.',
    )
  }

  if (!response.ok) {
    const message =
      response.status === 400
        ? 'The contact service rejected the message. Check the field lengths and try again.'
        : response.status === 401 || response.status === 403
          ? 'Supabase rejected the request. Verify the anon key and INSERT policy.'
          : response.status === 404
            ? 'The contact_messages table was not found. Run the provided SQL in Supabase.'
            : response.status === 429
              ? 'The contact service is receiving too many requests. Wait a moment and try again.'
              : `The contact service returned an error (HTTP ${response.status}). Please try again.`

    throw new ContactSubmissionError(
      'request-failed',
      message,
      response.status,
    )
  }
}
