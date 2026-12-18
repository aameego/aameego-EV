import { useEffect } from 'react'
import { prefersReducedMotion } from '../lib/site'

/**
 * Adds the reveal animation to every `[data-reveal]` element the first time
 * it enters the viewport. Re-runs whenever the page/route changes.
 */
export function useScrollReveal(pageKey) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          target.setAttribute('data-entered', 'true')
          target.classList.add('motion-safe:animate-scroll-reveal')
          observer.unobserve(target)
        })
      },
      { threshold: 0.02, rootMargin: '0px 0px -6% 0px' },
    )

    document.querySelectorAll('[data-reveal]').forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [pageKey])
}
