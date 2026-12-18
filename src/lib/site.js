import { CONTACT } from '../data/content'

export const nav = [
  ['Solutions', '/#solutions'],
  ['Fleet technology', '/#platform'],
  ['Case Studies', '/#case-studies'],
  ['Contact', '/contact'],
]

export const footerNav = [['Home', '/'], ...nav]

export const kp = 'https://karpragati.com/'

export const officeMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CONTACT.address.join(', '),
)}`

export const inquiryTopics = [
  'General inquiry',
  'Fleet partnership',
  'Rider rentals',
  'Battery swapping',
  'Support',
  'Supervisor app',
  'Fleet admin',
]

export const contactHref = (topic) => `/contact?${new URLSearchParams({ topic })}`

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const stagger = (index) => ({ '--reveal-delay': `${Math.min(index, 4) * 65}ms` })
