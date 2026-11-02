export interface ContactPrompt {
  label: string
  detail: string
}

export interface ContactConfig {
  eyebrow: string
  heading: string
  description: string
  prompts: ContactPrompt[]
  privacyNote: string
}

export const contact: ContactConfig = {
  eyebrow: 'Contact / 11',
  heading: "Let's Build Something Together.",
  description:
    "Whether you're hiring for a data-focused role or looking for a collaborator on an AI or analytics project, I'd be glad to hear from you. Share a little context below and I'll get back to you when I can.",
  prompts: [
    {
      label: 'Recruiters',
      detail: 'Data science, analytics and software roles.',
    },
    {
      label: 'Collaborators',
      detail: 'AI, data and product-focused projects.',
    },
    {
      label: 'Builders',
      detail: 'Questions about a project, tool or approach.',
    },
  ],
  privacyNote:
    'Your details are used only to reply to this message and are never shown publicly.',
}
