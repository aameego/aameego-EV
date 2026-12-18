import { RIDER_FEATURES } from '../../data/content'
import { contactHref, stagger } from '../../lib/site'
import { accent, heading, primary, secondary, sectionSpace, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import FleetRouteGraphic from './FleetRouteGraphic'

export default function Riders({ selectRider }) {
  return (
    <section
      id="riders"
      className={`${sectionSpace} overflow-hidden border-y border-line bg-[linear-gradient(120deg,#edf6f4,#ebf1fb)]`}
    >
      <div className={`${shell} grid items-center gap-10 lg:grid-cols-2 lg:gap-18`}>
        <div data-reveal>
          <Label>Built for riders</Label>
          <h2 className={`${heading} mt-4`}>
            Electric rentals for <span className={accent}>delivery riders.</span>
          </h2>
          <p className="mt-5 max-w-[480px] text-base leading-relaxed text-muted">
            Tell us where you work and how you use your vehicle. We’ll help you check rental
            options, onboarding requirements and support in your area.
          </p>
          <div className="mt-6 grid max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
            {RIDER_FEATURES.map(({ title, icon }) => (
              <div
                key={title}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-3 text-sm font-semibold"
              >
                <span className="text-brand-blue">
                  <Icon name={icon} size={18} />
                </span>
                {title}
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={primary} href={contactHref('Rider rentals')}>
              Enquire about a rental <Icon name="arrow" size={17} />
            </a>
            <a href="#platform" onClick={selectRider} className={secondary}>
              Explore the rider app <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>

        <figure
          data-reveal
          style={stagger(1)}
          className="group overflow-hidden rounded-[26px] border border-white bg-white/80 p-2.5 shadow-[0_24px_66px_-28px_#284d8545]"
        >
          <FleetRouteGraphic />
          <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2 py-3 sm:px-4 sm:py-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mist text-brand-blue">
              <Icon name="route" size={18} />
            </span>
            <span className="text-sm font-semibold">Sample last-mile delivery route</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
