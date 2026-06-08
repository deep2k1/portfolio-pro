// All TypeScript interfaces for the portfolio

export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  github: string
  live?: string
  featured?: boolean
}

export interface SkillGroup {
  category: string
  icon: string
  tags: string[]
}

export interface ExperienceItem {
  id: number
  role: string
  company: string
  duration: string
  location: string
  points: string[]
}

export interface EducationItem {
  id: number
  degree: string
  university: string
  duration: string
  location: string
}

export interface ContactForm {
  name: string
  email: string
  message: string
}

export interface ApiResponse {
  success: boolean
  message: string
  id?: string
}
