import { useEffect, useRef } from 'react'

export default function ScrollProgress({ pageKey }) {
  const line = useRef(null)

  useEffect(() => {
    let frame = 0

    function paint() {
      frame = 0
      const view = document.documentElement
      const length = view.scrollHeight - view.clientHeight
      const ratio = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0
      if (line.current) line.current.style.transform = `scaleX(${ratio})`
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    observer?.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer?.disconnect()
    }
  }, [pageKey])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] motion-reduce:hidden"
    >
      <div ref={line} className="h-full origin-left bg-brand [transform:scaleX(0)]" />
    </div>
  )
}
