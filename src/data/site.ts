export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface SiteConfig {
  name: string
  monogram: string
  role: string
  location: string
  description: string
  intro: string
  resumeUrl: string
  resumeFileName: string
}

export const siteConfig: SiteConfig = {
  name: 'Shubham Mane',
  monogram: 'SM',
  role: 'MCA Data Science Student · Aspiring Data Scientist',
  location: '',
  description:
    'Shubham Dattatray Mane is an MCA Data Science student at MIT Vishwaprayag University interested in Python, machine learning, data analysis and AI-driven software.',
  intro:
    'I am Shubham Dattatray Mane, an MCA Data Science student exploring Machine Learning, AI and practical software solutions.',
  resumeUrl: '',
  resumeFileName: '',
}

export const navigation: NavItem[] = [
  { label: 'Projects', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Shubham9876-ni',
    handle: '@Shubham9876-ni',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shubham-mane-02201b268/',
    handle: '/in/shubham-mane-02201b268',
  },
]
