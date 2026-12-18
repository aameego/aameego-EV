import { useState } from 'react'
import { ASSET_BASE, SERVICES, SWAP_STEPS } from '../../data/content'
import { contactHref, stagger } from '../../lib/site'
import {
  accent,
  heading,
  lift,
  panelHeading,
  press,
  sectionSpace,
  shell,
} from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import Picture from '../ui/Picture'

const icons = ['bolt', 'battery', 'wrench']
const titles = [
  'Electric two-wheeler rentals',
  'Battery swapping for compatible vehicles',
  'Rider onboarding and maintenance',
]
const descriptions = [
  'Electric two-wheelers for quick commerce teams and last-mile delivery riders, without the commitment of owning a vehicle.',
  'At participating stations, riders can exchange a depleted battery for a charged one. Ask which stations support your vehicle and check availability before you ride.',
  'Get help onboarding riders, preparing them for delivery work and keeping their vehicles road-ready.',
]
const scooterFallback = {
  src: `${ASSET_BASE}ev-scooter.webp`,
  alt: 'Example black electric delivery scooter fitted with a rear cargo box',
}

export default function Solutions() {
  const [active, setActive] = useState(0)
  const data = SERVICES[active]

  return (
    <section id="solutions" className={`${shell} ${sectionSpace}`}>
      <div data-reveal>
        <div>
          <Label>Our solutions</Label>
          <h2 className={`${heading} mt-4`}>
            Fleet services for <span className={accent}>delivery operations.</span>
          </h2>
        </div>
      </div>

      <div className="mt-8 grid gap-2.5 sm:grid-cols-3" aria-label="Fleet solutions">
        {SERVICES.map((item, index) => (
          <button
            data-reveal
            style={stagger(index)}
            key={item.id}
            aria-pressed={index === active}
            aria-controls="service-detail"
            onClick={() => setActive(index)}
            className={`${lift} ${press} group flex min-h-14 items-center gap-3 rounded-xl border px-4 py-2 text-left text-sm font-bold hover:shadow-[0_16px_32px_-22px_#274eaa7a] ${
              index === active
                ? 'border-transparent bg-brand text-white'
                : 'border-line bg-white text-ink hover:border-brand-blue'
            }`}
          >
            <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-motion motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
              <Icon name={icons[index]} />
            </span>
            <span>{item.eyebrow}</span>
            <span className="ml-auto motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
              <Icon name={index === active ? 'up' : 'arrow'} size={16} />
            </span>
          </button>
        ))}
      </div>

      <div
        data-reveal
        id="service-detail"
        className="mt-3 grid overflow-hidden rounded-[25px] border border-line bg-white md:grid-cols-2"
        aria-live="polite"
      >
        <div
          key={data.id}
          className="p-6 motion-safe:animate-[panel-arrive_.42s_var(--ease-motion)_both] sm:p-10"
        >
          <h3 className={panelHeading}>{titles[active]}</h3>
          <p className="mt-3 text-base leading-relaxed text-muted">{descriptions[active]}</p>
          <ul className="mt-5 space-y-2.5">
            {data.points.map(({ title }) => (
              <li className="flex items-center gap-2.5 text-sm font-semibold" key={title}>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mist text-brand-blue">
                  <Icon name="check" size={15} />
                </span>
                {title}
              </li>
            ))}
          </ul>
          {active === 1 && (
            <ol className="mt-5 flex flex-wrap items-center gap-2">
              {SWAP_STEPS.map(([step, title]) => (
                <li key={step} className="rounded-full bg-mist px-3 py-1.5 text-sm text-ink">
                  <strong>{step}</strong> {title}
                </li>
              ))}
            </ol>
          )}
          <a
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-blue hover:underline"
            href={contactHref(['Fleet partnership', 'Battery swapping', 'Support'][active])}
          >
            Ask about {data.eyebrow.toLowerCase()} <Icon name="arrow" size={16} />
          </a>
        </div>

        <figure className="group relative flex min-h-[265px] flex-col justify-end overflow-hidden bg-mist sm:min-h-[330px] md:min-h-[415px]">
          <Picture
            key={data.image}
            src={ASSET_BASE + data.image}
            alt={data.alt}
            fallback={active === 0 ? scooterFallback : undefined}
            className="absolute inset-0 size-full object-cover object-center motion-safe:animate-[photo-settle_.65s_ease-out_both] motion-safe:transition-[scale] motion-safe:duration-500 motion-safe:ease-motion motion-safe:group-hover:scale-[1.04]"
          />
          <figcaption className="relative m-3 self-start rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
            {data.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
