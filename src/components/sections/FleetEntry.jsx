import { useRef } from 'react'
import { ASSET_BASE, FLEET_ROLES } from '../../data/content'
import { contactHref, stagger } from '../../lib/site'
import {
  heading,
  panelHeading,
  press,
  primary,
  sectionSpace,
  shell,
} from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import Picture from '../ui/Picture'
import FleetDetails from './FleetDetails'

export default function FleetEntry({ active, select }) {
  const tabs = useRef([])

  function moveTab(event, index) {
    const last = FLEET_ROLES.length - 1
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? last
          : event.key === 'ArrowRight'
            ? (index + 1) % FLEET_ROLES.length
            : event.key === 'ArrowLeft'
              ? (index + last) % FLEET_ROLES.length
              : null
    if (next === null) return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus({ preventScroll: true })
  }

  return (
    <section
      id="platform"
      aria-labelledby="platform-title"
      className="border-y border-line bg-[linear-gradient(120deg,#edf6f4,#edf2fb)]"
    >
      <div className={`${shell} ${sectionSpace}`}>
        <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)] lg:gap-x-0">
          <div data-reveal>
            <Label>Fleet technology</Label>
            <h2 id="platform-title" className={`${heading} mt-3`}>
              A workspace for every role
            </h2>
          </div>

          <div
            data-reveal
            style={stagger(1)}
            role="tablist"
            aria-label="Fleet technology roles"
            className="relative isolate grid min-w-0 grid-cols-3 rounded-xl border border-line bg-white p-1.5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px left-1.5 h-1 w-[calc((100%_-_0.75rem)/3)] rounded-full bg-brand motion-safe:transition-transform motion-safe:duration-350 motion-safe:ease-motion"
              style={{ transform: `translateX(${active * 100}%)` }}
            />
            {FLEET_ROLES.map((role, index) => (
              <button
                key={role.id}
                ref={(node) => {
                  tabs.current[index] = node
                }}
                id={`fleet-tab-${role.id}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls={`fleet-panel-${role.id}`}
                tabIndex={active === index ? 0 : -1}
                onKeyDown={(event) => moveTab(event, index)}
                onClick={() => select(index)}
                className={`${press} relative flex min-h-12 items-center justify-center gap-2 rounded-lg px-1.5 text-sm font-semibold transition sm:px-4 ${
                  active === index
                    ? 'bg-mist text-brand-blue'
                    : 'text-ink hover:bg-paper hover:text-brand-blue'
                }`}
              >
                <span className="hidden sm:inline-flex">
                  <Icon name={role.icon} size={17} />
                </span>
                {role.name}
              </button>
            ))}
          </div>
        </div>

        <div
          data-reveal
          style={stagger(1)}
          className="mt-5 grid overflow-hidden rounded-2xl border border-line bg-white"
        >
          {FLEET_ROLES.map((role, index) => (
            <div
              key={role.id}
              id={`fleet-panel-${role.id}`}
              role="tabpanel"
              aria-labelledby={`fleet-tab-${role.id}`}
              aria-hidden={active !== index}
              inert={active !== index}
              className={`col-start-1 row-start-1 grid min-w-0 lg:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)] ${
                active === index ? '' : 'invisible'
              }`}
            >
              <div
                className={`min-w-0 self-center p-6 sm:p-8 lg:p-10 ${
                  active === index ? 'motion-safe:animate-[rise_.38s_ease-out_both]' : ''
                }`}
              >
                <Label preserveCase={role.label.toLowerCase().includes('aameego')}>
                  {role.label}
                </Label>
                <h3 className={`${panelHeading} mt-3`}>{role.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{role.summary}</p>
                <ul className="mt-4 space-y-2">
                  {role.tools.map((title) => (
                    <li key={title} className="flex items-center gap-2 text-sm font-semibold">
                      <span className="text-brand-green">
                        <Icon name="check" size={16} />
                      </span>
                      {title}
                    </li>
                  ))}
                </ul>
                <a className={`${primary} mt-5`} href={contactHref(role.intent)}>
                  Enquire about {role.name.toLowerCase()} tools <Icon name="arrow" size={16} />
                </a>
              </div>

              <figure className="group grid min-w-0 grid-rows-[1fr_auto] overflow-hidden bg-brand-dark text-white">
                <div
                  className={`relative aspect-[36/23] w-full overflow-hidden ${
                    role.id === 'admin' ? 'bg-mist' : 'bg-ink'
                  }`}
                >
                  <Picture
                    src={ASSET_BASE + role.image}
                    alt={role.imageAlt}
                    className={`absolute inset-0 size-full object-contain motion-safe:transition-[scale] motion-safe:duration-500 motion-safe:ease-motion motion-safe:group-hover:scale-[1.035] ${
                      active === index ? 'motion-safe:animate-[photo-settle_.55s_ease-out_both]' : ''
                    }`}
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm leading-relaxed sm:px-5">
                  {role.imageCaption}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        <FleetDetails />
      </div>
    </section>
  )
}
