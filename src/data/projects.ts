export type ProjectTone = 'aura' | 'azure' | 'ember'

export type ProjectVisual =
  | 'trustlayer'
  | 'mini-jira'
  | 'interview'
  | 'faers'
  | 'portfolio'

export interface ProjectLinks {
  live?: string
  github?: string
}

export interface Project {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  category: string
  year?: string
  role: string
  teamSize?: number
  mentor?: string
  period?: string
  tags: string[]
  links: ProjectLinks
  visual: ProjectVisual
  tone: ProjectTone
}

/**
 * Project links and details are included only when supplied or already present.
 */
export const projects: Project[] = [
  {
    id: 'trustlayer',
    number: '01',
    title: 'TrustLayer',
    subtitle: 'Multi-Model AI Detector',
    description:
      'An AI-powered application designed to detect potentially AI-generated text, images and audio using machine learning models. My work focused on backend development and machine learning: building FastAPI services and REST APIs, integrating and evaluating pretrained models, implementing preprocessing and inference pipelines, handling predictions and confidence scores, and connecting backend services with the application.',
    category: 'AI & Machine Learning',
    year: '2026',
    role: 'Backend Development & Machine Learning',
    teamSize: 5,
    mentor: 'Arpita Mandal',
    period: '2 February 2026 – 30 May 2026',
    tags: [
      'Python',
      'FastAPI',
      'Machine Learning',
      'Scikit-learn',
      'Hugging Face Transformers',
      'OpenCV',
      'Librosa',
      'PostgreSQL',
      'Flutter',
      'Dart',
    ],
    links: {
      live: '',
      github: '',
    },
    visual: 'trustlayer',
    tone: 'aura',
  },
  {
    id: 'mini-jira',
    number: '02',
    title: 'Mini Jira',
    subtitle: 'Project Management Tool',
    description:
      'A web-based project and task management application inspired by Jira, designed to simplify project organization, task tracking and workflow management. My contribution focused on backend development: Spring Boot services, RESTful APIs, project and task CRUD operations, MySQL with JPA/Hibernate, and frontend-facing backend services.',
    category: 'Project Management',
    role: 'Backend Development',
    teamSize: 5,
    tags: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'REST APIs',
      'JPA/Hibernate',
      'MySQL',
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    links: { live: '', github: '' },
    visual: 'mini-jira',
    tone: 'azure',
  },
  {
    id: 'ai-interview-agent',
    number: '03',
    title: 'AI Interview Agent',
    subtitle: 'Details to be confirmed',
    description:
      'Project summary, personal contribution, technologies and status have not yet been confirmed.',
    category: 'AI project',
    role: '',
    tags: [],
    links: {
      live: '',
      github: '',
    },
    visual: 'interview',
    tone: 'azure',
  },
  {
    id: 'faers-analysis',
    number: '04',
    title: 'FAERS Analysis',
    subtitle: 'Details to be confirmed',
    description:
      'Project summary, personal contribution, technologies and status have not yet been confirmed.',
    category: 'Data analysis',
    role: '',
    tags: [],
    links: {
      live: '',
      github: '',
    },
    visual: 'faers',
    tone: 'ember',
  },
  {
    id: 'personal-portfolio',
    number: '05',
    title: 'Personal Portfolio',
    subtitle: 'Interactive 3D Portfolio',
    description:
      'A cinematic developer portfolio built around a custom shader globe, a real-time astronaut scene and a scroll-driven narrative that keeps the story — and the work — at the centre.',
    category: 'Creative development',
    year: '2026',
    role: 'Design / WebGL / Motion',
    tags: ['React', 'Three.js', 'R3F', 'GSAP'],
    links: {
      live: '',
      github: '',
    },
    visual: 'portfolio',
    tone: 'azure',
  },
]
