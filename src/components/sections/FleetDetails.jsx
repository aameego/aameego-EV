import { FLEET_COUNTS, FLEET_HUBS, FLEET_SOURCE } from '../../data/content'
import { card, panelHeading } from '../../lib/styles'
import Icon from '../ui/Icon'

export default function FleetDetails() {
  return (
    <details className="group mt-4 rounded-xl border border-line bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        Fleet figures and Gurugram hubs
        <span className="text-brand-blue transition-transform group-open:rotate-45">
          <Icon name="plus" size={18} />
        </span>
      </summary>

      <div className="space-y-6 border-t border-line p-4 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <h3 className={panelHeading}>Fleet figures</h3>
            <a
              href={FLEET_SOURCE}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-blue hover:underline"
            >
              Source: KarPragati <Icon name="up" size={15} />
            </a>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {FLEET_COUNTS.map(([number, label]) => (
              <div className={card} key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-display text-panel-title font-medium text-brand-blue">
                  {number}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className={panelHeading}>Operating hubs in Gurugram</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {FLEET_HUBS.map((hub) => (
              <li className={card} key={hub.name}>
                <h4 className="font-semibold">{hub.name}</h4>
                <p className="mt-2 text-sm text-muted">{hub.area}</p>
                <a
                  href={hub.map}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
                >
                  View hub on map <Icon name="pin" size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  )
}
