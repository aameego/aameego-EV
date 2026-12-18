import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CASE_STUDIES, FLEET_ROLES } from '../data/content'
import { prefersReducedMotion } from '../lib/site'

/**
 * Small client-side router that mirrors the original Figma Make behaviour:
 * links are intercepted, history entries are pushed, scroll positions are
 * restored on back/forward, and hash links scroll to their section.
 */
export function useAppRouter() {
  const [route, setRoute] = useState(() => new URL(window.location.href))
  const currentUrl = useRef(route)
  const scrollPositions = useRef(new Map())
  const travel = useRef('initial')
  const main = useRef(null)

  const path = route.pathname.replace(/\/+$/, '') || '/'
  const pageKey = path + route.search
  const roleIndex = FLEET_ROLES.findIndex((item) => path === `/fleet/${item.id}`)
  const legacyFleet = path === '/fleet' || roleIndex >= 0
  const legacyStudies = path === '/case-studies'
  const study = CASE_STUDIES.find((item) => path === `/case-studies/${item.id}`)

  function navigate(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (
      !(link instanceof HTMLAnchorElement) ||
      link.hasAttribute('download') ||
      (link.target && link.target !== '_self')
    ) {
      return
    }
    const next = new URL(link.href)
    if (next.origin !== window.location.origin) return

    event.preventDefault()
    const previous = currentUrl.current
    scrollPositions.current.set(previous.href, window.scrollY)
    travel.current =
      next.hash && next.pathname === previous.pathname && next.search === previous.search
        ? 'section'
        : 'page'

    if (next.href !== previous.href) window.history.pushState(null, '', next)
    currentUrl.current = next
    setRoute(next)
  }

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    function onHistory() {
      scrollPositions.current.set(currentUrl.current.href, window.scrollY)
      travel.current = 'history'
      const next = new URL(window.location.href)
      currentUrl.current = next
      setRoute(next)
    }

    window.addEventListener('popstate', onHistory)
    return () => {
      window.history.scrollRestoration = previousRestoration
      window.removeEventListener('popstate', onHistory)
    }
  }, [])

  useEffect(() => {
    const title = legacyFleet
      ? 'Fleet Management'
      : study
        ? study.name
        : path === '/contact'
          ? 'Contact'
          : undefined
    document.title = title
      ? `${title} | aameego`
      : 'aameego | Electric Fleet Management for the Last Mile'
  }, [path, legacyFleet, study])

  useLayoutEffect(() => {
    const mode = travel.current
    const targetId =
      route.hash.slice(1) || (legacyFleet ? 'platform' : legacyStudies ? 'case-studies' : '')
    const target = targetId ? document.getElementById(targetId) : null
    const restored =
      mode === 'history' ? scrollPositions.current.get(route.href) : undefined

    if (restored !== undefined) {
      window.scrollTo({ top: restored, behavior: 'instant' })
    } else if (target) {
      target.scrollIntoView({
        behavior: mode === 'section' && !prefersReducedMotion() ? 'smooth' : 'instant',
      })
    } else if (mode !== 'initial') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    if (mode !== 'initial') {
      if (target && restored === undefined) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1
        target.focus({ preventScroll: true })
      } else {
        main.current?.focus({ preventScroll: true })
      }
    }
  }, [route, legacyFleet, legacyStudies])

  return {
    route,
    path,
    hash: route.hash,
    search: route.search,
    pageKey,
    roleIndex,
    legacyFleet,
    legacyStudies,
    study,
    main,
    navigate,
  }
}
