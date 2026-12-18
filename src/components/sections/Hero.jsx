import { ASSET_BASE } from '../../data/content'
import { contactHref, stagger } from '../../lib/site'
import { accent, primary, secondary, sectionSpace, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Picture from '../ui/Picture'

const scooterFallback = {
  src: `${ASSET_BASE}ev-scooter.webp`,
  alt: 'Example black electric delivery scooter fitted with a rear cargo box',
}

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#f5f8fb]"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-8 bg-[radial-gradient(ellipse_at_100%_18%,#d9e5fb,transparent_56%),radial-gradient(ellipse_at_0%_0%,#d8eee8,transparent_53%)] motion-safe:animate-[ambient-drift_4.5s_ease-out_both]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#878fa224_1px,transparent_1px),linear-gradient(90deg,#878fa224_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(110deg,transparent_25%,#000_100%)]"
      />

      <div
        className={`${shell} ${sectionSpace} relative grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-12`}
      >
        <div className="relative">
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-2 text-[12px] font-bold tracking-[.12em] text-brand-green motion-safe:animate-scroll-reveal">
            <span className="size-2 rounded-full bg-brand-green motion-safe:animate-[signal_2.4s_ease-out_2]" />
            aameego Fleet Management
          </p>
          <h1
            id="hero-title"
            style={stagger(1)}
            className="mt-5 max-w-[20ch] font-display text-hero-title font-medium tracking-[-.04em] text-balance motion-safe:animate-scroll-reveal"
          >
            Electric fleets <span className={accent}>for the last mile.</span>
          </h1>
          <p
            style={stagger(2)}
            className="mt-4 max-w-[460px] text-base leading-relaxed text-muted motion-safe:animate-scroll-reveal sm:text-lg"
          >
            Electric two-wheeler rentals, battery swapping for compatible vehicles, and
            rider support for quick commerce and last-mile delivery.
          </p>
          <div
            style={stagger(3)}
            className="mt-7 flex flex-wrap gap-3 motion-safe:animate-scroll-reveal"
          >
            <a href={contactHref('Fleet partnership')} className={primary}>
              Partner with us <Icon name="arrow" size={17} />
            </a>
            <a href="#solutions" className={secondary}>
              Explore solutions <Icon name="down" size={17} />
            </a>
          </div>
        </div>

        <figure className="overflow-hidden rounded-[26px] border border-white bg-white/80 p-2.5 shadow-[0_24px_66px_-28px_#284d8560] motion-safe:animate-[rise_.8s_.15s_both]">
          <div className="overflow-hidden rounded-[18px] bg-mist">
            <Picture
              src={`${ASSET_BASE}rider-delivery.webp`}
              alt="Helmeted rider holding a parcel beside a parked electric cargo scooter"
              fallback={scooterFallback}
              eager
              className="aspect-[4/3] w-full object-cover motion-safe:animate-[photo-settle_1.7s_ease-out_both] motion-safe:transition-[scale] motion-safe:duration-500 motion-safe:hover:scale-105"
            />
          </div>
        </figure>
      </div>
    </section>
  )
}
