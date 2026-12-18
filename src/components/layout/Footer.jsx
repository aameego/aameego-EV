import { ASSET_BASE, CONTACT } from '../../data/content'
import { LEGAL } from '../../data/legal'
import { footerNav, kp, officeMap } from '../../lib/site'
import { press, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import OfficeAddress from '../ui/OfficeAddress'
import Picture from '../ui/Picture'

const link =
  'inline-flex min-h-11 max-w-full items-center gap-2 text-left text-sm font-medium text-[#e3edf5] transition-colors hover:text-brand-glow hover:underline underline-offset-4'
const title = 'font-display text-lg font-medium'

export default function Footer({ policy, path }) {
  return (
    <footer className="relative border-t border-brand-green bg-ink bg-[radial-gradient(ellipse_at_0%_0%,#1c484a,transparent_66%)] text-white">
      <div
        className={`${shell} grid gap-y-7 py-9 sm:grid-cols-2 sm:gap-x-10 sm:py-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.7fr)_minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-8`}
      >
        <div>
          <a
            href="/"
            aria-label="aameego home"
            className={`group inline-flex min-h-11 items-center gap-3 font-display text-2xl font-medium ${press}`}
          >
            <Picture
              src={`${ASSET_BASE}aameego-mark.png`}
              alt=""
              className="size-10 rounded-lg bg-white p-1.5 object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105"
            />
            aameego
          </a>
          <p className="mt-3 max-w-[27ch] text-sm leading-relaxed text-[#d8e6ef]">
            Electric fleet rentals, battery swapping and rider support for last-mile
            delivery.
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={title}>
            Explore
          </h2>
          <ul className="mt-1">
            {footerNav.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={href === path ? 'page' : undefined}
                  className={`${link} aria-[current=page]:text-brand-glow`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="min-w-0" aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={title}>
            Contact details
          </h2>
          <ul className="mt-1">
            <li>
              <a className={link} href={`mailto:${CONTACT.marketing}`}>
                <Icon name="mail" size={17} />
                <span className="wrap-anywhere">{CONTACT.marketing}</span>
              </a>
            </li>
            <li>
              <a className={link} href={`tel:${CONTACT.tel}`}>
                <Icon name="phone" size={17} />
                {CONTACT.phone}
              </a>
            </li>
          </ul>
          <div className="mt-2 border-t border-white/25 pt-3">
            <p className="text-sm font-semibold">Gurugram office</p>
            <OfficeAddress light />
            <a className={`${link} text-brand-glow`} href={officeMap}>
              <Icon name="pin" size={17} />
              View on map
            </a>
          </div>
        </section>

        <section aria-labelledby="footer-privacy">
          <h2 id="footer-privacy" className={title}>
            Privacy &amp; information
          </h2>
          <p className="mt-2 max-w-[29ch] text-sm leading-relaxed text-[#d8e6ef]">
            The enquiry form opens an email draft. This website doesn’t send or store your
            form entries.
          </p>
          <ul className="mt-2">
            {Object.entries(LEGAL).map(([key, item]) => (
              <li key={key}>
                <button type="button" className={link} onClick={() => policy(key)}>
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="border-t border-white/25 bg-[#0d1d30]/70">
        <div
          className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3`}
        >
          <p className="text-sm text-[#d8e6ef]">© {new Date().getFullYear()} aameego</p>
          <a href={kp} className={link}>
            Powered by KarPragati Technologies Pvt. Ltd. <Icon name="up" size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
