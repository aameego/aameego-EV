import { useEffect, useRef, useState } from 'react'
import { ASSET_BASE, CASE_STUDIES } from '../../data/content'
import { prefersReducedMotion, stagger } from '../../lib/site'
import { heading, press, sectionSpace, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import Picture from '../ui/Picture'

const control =
  'grid size-11 place-items-center rounded-xl border border-line bg-white text-brand-blue transition duration-250 ease-motion hover:border-ink hover:bg-ink hover:text-white motion-safe:[&[aria-disabled=false]]:hover:scale-105 motion-safe:[&[aria-disabled=false]]:active:scale-95 aria-disabled:cursor-default aria-disabled:border-line aria-disabled:bg-white aria-disabled:text-muted'

export default function CaseStudySection() {
  const rail = useRef(null)
  const [range, setRange] = useState({
    first: 0,
    last: CASE_STUDIES.length - 1,
    previous: false,
    next: false,
  })

  function update() {
    const viewport = rail.current
    if (!viewport) return
    const left = viewport.scrollLeft
    const right = left + viewport.clientWidth
    const visible = Array.from(viewport.children).flatMap((child, index) => {
      const { offsetLeft, offsetWidth } = child
      const overlap = Math.min(offsetLeft + offsetWidth, right) - Math.max(offsetLeft, left)
      return overlap >= offsetWidth / 2 ? [index] : []
    })
    const next = {
      first: visible[0] ?? 0,
      last: visible[visible.length - 1] ?? 0,
      previous: left > 2,
      next: right < viewport.scrollWidth - 2,
    }
    setRange((current) =>
      current.first === next.first &&
      current.last === next.last &&
      current.previous === next.previous &&
      current.next === next.next
        ? current
        : next,
    )
  }

  useEffect(() => {
    update()
    const observer = new ResizeObserver(update)
    if (rail.current) observer.observe(rail.current)
    return () => observer.disconnect()
  }, [])

  function move(direction) {
    const viewport = rail.current
    if (!viewport || (direction === 1 ? !range.next : !range.previous)) return
    const cards = Array.from(viewport.children)
    const left = viewport.scrollLeft
    const destination =
      direction === 1
        ? cards.find((card) => card.offsetLeft > left + 2)
        : cards.reverse().find((card) => card.offsetLeft < left - 2)
    if (destination) {
      viewport.scrollTo({
        left: destination.offsetLeft,
        behavior: prefersReducedMotion() ? 'instant' : 'smooth',
      })
    }
  }

  const scrollable = range.previous || range.next

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className={`${shell} ${sectionSpace}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div data-reveal>
          <Label>Case studies</Label>
          <h2 id="case-studies-title" className={`${heading} mt-3`}>
            Fleet technology in practice
          </h2>
        </div>
        {scrollable && (
          <div className="flex items-center gap-2">
            <span aria-live="polite" className="mr-2 text-sm tabular-nums text-muted">
              {range.first === range.last
                ? range.first + 1
                : `${range.first + 1}–${range.last + 1}`}{' '}
              of {CASE_STUDIES.length}
            </span>
            <button
              className={control}
              type="button"
              aria-label="Previous case study"
              aria-controls="case-study-rail"
              aria-disabled={!range.previous}
              onClick={() => move(-1)}
            >
              <span className="rotate-180">
                <Icon name="arrow" size={17} />
              </span>
            </button>
            <button
              className={control}
              type="button"
              aria-label="Next case study"
              aria-controls="case-study-rail"
              aria-disabled={!range.next}
              onClick={() => move(1)}
            >
              <Icon name="arrow" size={17} />
            </button>
          </div>
        )}
      </div>

      <div
        id="case-study-rail"
        ref={rail}
        role="group"
        aria-label="Case study gallery"
        tabIndex={scrollable ? 0 : undefined}
        onScroll={update}
        onKeyDown={(event) => {
          if (
            event.target !== event.currentTarget ||
            !scrollable ||
            (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
          ) {
            return
          }
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }}
        className="relative mt-4 grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain rounded-xl pt-2 pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue sm:auto-cols-[calc((100%_-_1rem)/2)] lg:auto-cols-[calc((100%_-_2rem)/3)]"
      >
        {CASE_STUDIES.map((item, index) => (
          <article
            data-reveal
            style={stagger(index)}
            key={item.id}
            className="group flex min-w-0 snap-start"
          >
            <a
              href={`/case-studies/${item.id}`}
              aria-labelledby={`case-action-${item.id} case-title-${item.id}`}
              className={`${press} relative flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[translate,scale,border-color,box-shadow] duration-300 ease-motion group-hover:border-brand-blue group-hover:shadow-[0_22px_32px_-23px_#274eaa8c] focus-visible:border-brand-blue focus-visible:outline-offset-[-3px] motion-safe:group-hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5`}
            >
              <div className="overflow-hidden border-b border-line bg-mist p-3">
                <Picture
                  src={ASSET_BASE + item.image}
                  alt={item.imageAlt}
                  className="aspect-[16/9] w-full rounded-lg object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-motion motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                />
              </div>
              <div className="flex grow flex-col items-start p-5">
                <p className="text-sm font-semibold text-brand-green">{item.sector}</p>
                <h3
                  id={`case-title-${item.id}`}
                  className="mt-2 font-display text-xl font-medium text-balance"
                >
                  {item.name}
                </h3>
                <p className="mt-1 grow text-sm text-muted">{item.clientName}</p>
                <span
                  id={`case-action-${item.id}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-blue group-hover:underline group-focus-within:underline"
                >
                  Read case study{' '}
                  <span className="motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-motion motion-safe:group-hover:translate-x-1.5 motion-safe:group-focus-within:translate-x-1.5">
                    <Icon name="arrow" size={17} />
                  </span>
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
