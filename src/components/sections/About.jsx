import { ASSET_BASE } from '../../data/content'
import { kp } from '../../lib/site'
import { heading, sectionSpace, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import Picture from '../ui/Picture'

export default function About() {
  return (
    <section id="about" className={`${shell} ${sectionSpace}`}>
      <div
        data-reveal
        className="relative grid items-center gap-8 overflow-hidden rounded-[30px] bg-brand-dark p-7 text-white sm:p-12 lg:grid-cols-[1.1fr_.9fr] lg:p-15"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_10%,#407b984a,transparent_66%)]"
        />
        <div className="relative">
          <Label light preserveCase>
            About aameego
          </Label>
          <h2 className={`${heading} mt-4`}>KarPragati’s electric fleet business.</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-[#e0edf4]">
            aameego is the electric fleet management brand of Kar Pragati Technologies
            Private Limited. We work with independent riders and delivery teams that need
            electric two-wheelers and day-to-day fleet support.
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/30 bg-ink/65 p-5 sm:p-7 lg:justify-self-end">
          <Picture
            src={`${ASSET_BASE}aameego-mark.png`}
            alt="aameego mark"
            className="size-12 object-contain"
          />
          <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-brand-glow">
            Powered by
          </p>
          <h3 className="mt-1 font-display text-xl leading-snug font-medium">
            KarPragati Technologies Pvt. Ltd.
          </h3>
          <a
            href={kp}
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-glow hover:underline"
          >
            Visit karpragati.com <Icon name="up" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
