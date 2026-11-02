export type SkillTone = 'aura' | 'azure' | 'ember'

export interface ProfileFact {
  label: string
  value: string
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  tone: SkillTone
  skills: string[]
}

export interface ExperienceEntry {
  role: string
  organisation: string
  status: string
  location: string
  summary: string
  responsibilities: string[]
  focus: string[]
}

export interface EducationEntry {
  id: string
  qualification: string
  field: string
  institution: string
  location: string
  period: string
  result: string
  status: string
  tone: SkillTone
}

export interface Certification {
  name: string
  provider: string
  format: string
  courseCount: number
  aggregate: string
  summary: string
  topics: string[]
}

export interface ResumeConfig {
  href: string
  fileName: string
  description: string
  highlights: string[]
}

/**
 * Profile content supplied for the portfolio. Private contact details,
 * date of birth and residential address are intentionally excluded.
 */
export const profile = {
  name: 'Shubham Dattatray Mane',
  shortName: 'Shubham Mane',
  initials: 'SM',
  role: 'MCA Data Science Student · Aspiring Data Scientist',
  program: 'Master of Computer Applications',
  specialization: 'Data Science',
  university: 'MIT Vishwaprayag University',
  location: 'Solapur, Maharashtra',
  summary:
    'I am an MCA student specializing in Data Science at MIT Vishwaprayag University, with a strong foundation in Python, SQL, Machine Learning, and Data Analysis.',
  about: [
    'I am interested in transforming raw data into meaningful insights and developing practical AI-driven solutions. I have worked on AI-based applications, machine learning model integration, backend APIs, and database-driven systems.',
    'I enjoy exploring data science, machine learning, artificial intelligence, and software development while continuously improving my technical and analytical skills.',
  ],
  focusAreas: ['Python', 'Machine Learning', 'SQL', 'Data Analysis'],
  interests: ['Sketching', 'Painting', 'Riding'],
  facts: [
    { label: 'Program', value: 'MCA · Data Science' },
    { label: 'University', value: 'MIT Vishwaprayag University' },
    { label: 'Current focus', value: 'AI, ML and analytics' },
  ] satisfies ProfileFact[],
}

export const technicalSkills: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Languages used across data work and software projects.',
    tone: 'aura',
    skills: ['Python', 'Java', 'JavaScript', 'Dart', 'SQL'],
  },
  {
    id: 'data-science',
    title: 'Data Science & Machine Learning',
    description: 'Methods and tools for preparing data, analysis and predictive modeling.',
    tone: 'azure',
    skills: [
      'Pandas',
      'Scikit-learn',
      'NumPy',
      'Machine Learning',
      'Data Analysis',
      'EDA',
      'Data Cleaning',
      'Data Wrangling',
      'Data Visualization',
      'Statistical Analysis',
      'Predictive Modeling',
      'Jupyter Notebook',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Computer Vision',
    description: 'Libraries and approaches explored across AI, vision and audio projects.',
    tone: 'aura',
    skills: [
      'Generative AI',
      'Hugging Face Transformers',
      'OpenCV',
      'Librosa',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    description: 'Backend frameworks, APIs and databases used in application projects.',
    tone: 'ember',
    skills: ['FastAPI', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Tools used for coding, version control and analysis.',
    tone: 'ember',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
]

export const experience: ExperienceEntry = {
  role: 'Placement Cell Coordinator',
  organisation: 'MIT Vishwaprayag University',
  status: 'Position of responsibility',
  location: 'Solapur, Maharashtra',
  summary:
    'A student leadership responsibility supporting placement activities and coordination between students and the university placement cell.',
  responsibilities: [
    'Coordinating placement-related activities.',
    'Communicating recruitment updates.',
    'Assisting with placement drives.',
    'Supporting student registration and placement opportunities.',
    'Coordinating between students and the placement cell.',
  ],
  focus: ['Coordination', 'Communication', 'Student support'],
}

export const education: EducationEntry[] = [
  {
    id: 'mca',
    qualification: 'MCA',
    field: 'Computer Applications · Data Science specialization',
    institution: 'MIT Vishwaprayag University',
    location: 'Solapur',
    period: '2025–2027',
    result: 'CGPA 6.86 / 10',
    status: 'In progress',
    tone: 'aura',
  },
  {
    id: 'hsc',
    qualification: 'HSC (12th)',
    field: 'Higher Secondary Certificate',
    institution: 'H.D. Junior College',
    location: 'Solapur',
    period: '2022',
    result: '53.83%',
    status: 'Completed',
    tone: 'azure',
  },
  {
    id: 'ssc',
    qualification: 'SSC (10th)',
    field: 'Secondary School Certificate',
    institution: 'S.H.N. High School',
    location: 'Solapur',
    period: '2020',
    result: '77.60%',
    status: 'Completed',
    tone: 'ember',
  },
]

export const certification: Certification = {
  name: 'IBM Data Science Professional Certificate',
  provider: 'IBM (Coursera)',
  format: 'Professional certificate',
  courseCount: 12,
  aggregate: '75 / 100',
  summary:
    'A 12-course professional certificate covering Python, SQL, data analysis, data cleaning and wrangling, exploratory data analysis, visualization, statistics, machine learning, predictive modeling and generative AI.',
  topics: [
    'Python',
    'SQL',
    'Data Science',
    'Data Analysis',
    'Data Cleaning',
    'Data Wrangling',
    'EDA',
    'Data Visualization',
    'Statistical Analysis',
    'Machine Learning',
    'Scikit-learn',
    'Jupyter Notebooks',
    'Pandas',
    'Generative AI',
    'Predictive Modeling',
  ],
}

export const resume: ResumeConfig = {
  href: '',
  fileName: '',
  description: '',
  highlights: ['Education', 'Skills', 'Projects', 'Experience'],
}
