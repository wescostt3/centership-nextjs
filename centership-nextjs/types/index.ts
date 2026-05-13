// ─── Site-wide shared types ───────────────────────────────────────────────

export interface NavLink {
  label: string
  href: string
  isCTA?: boolean
}

export interface HeroStat {
  num: string
  unit: string
  label: string
}

export interface ValueItem {
  title: string
  description: string
}

export interface ServiceItem {
  num: string
  title: string
  description: string
  icon: string // SVG path data or identifier
}

export interface ProcessStep {
  num: string
  title: string
  description: string
}

export interface DifferentialItem {
  title: string
  description: string
}

export interface DiffMetric {
  num: string
  unit: string
  label: string
}

export interface PortfolioItem {
  id: number
  title: string
  subtitle: string
  badge: string
  featured?: boolean
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  rating: number
}

export interface FAQItem {
  question: string
  answer: string
}

export interface ContactInfo {
  phone: string
  whatsapp: string
  email: string
  location: string
  hours: string
}

export interface ServiceOption {
  value: string
  label: string
}
