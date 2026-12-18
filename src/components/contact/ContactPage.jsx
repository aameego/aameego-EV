import { CONTACT } from '../../data/content'
import { inquiryTopics, officeMap } from '../../lib/site'
import { shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import OfficeAddress from '../ui/OfficeAddress'
import Inquiry from './Inquiry'

export default function ContactPage({ search }) {
  const topic = new URLSearchParams(search).get('topic')
  const intent = inquiryTopics.find((item) => item === topic) ?? 'General inquiry'

  return (
    <section
      aria-labelledby="contact-title"
      className="bg-[radial-gradient(ellipse_at_5%_0%,#e4f1eb,transparent_62%),linear-gradient(115deg,#f7f9fc,#edf2fa)]"
    >
      <div
        className={`${shell} grid items-start gap-6 py-9 sm:py-12 md:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] md:grid-rows-[auto_1fr] lg:gap-x-14 lg:py-16`}
      >
        <div className="motion-safe:animate-[rise_.45s_ease-out_both] md:col-start-1 md:row-start-1">
          <Label preserveCase>aameego fleet team</Label>
          <h1
            id="contact-title"
            className="mt-3 font-display text-page-title font-medium tracking-tight"
          >
            Contact
          </h1>
          <p className="mt-3 max-w-[35ch] leading-relaxed text-muted">
            Ask about vehicle rentals, fleet partnerships, or support for the aameego apps.
          </p>
        </div>

        <section
          aria-labelledby="inquiry-title"
          className="relative min-w-0 rounded-2xl border border-line bg-white p-5 shadow-[0_20px_52px_-32px_#284d8550] before:absolute before:inset-x-5 before:top-0 before:h-0.5 before:bg-brand sm:p-8 md:col-start-2 md:row-span-2 md:row-start-1 motion-safe:animate-[rise_.5s_.07s_ease-out_both]"
        >
          <Inquiry intent={intent} />
        </section>

        <div className="min-w-0 space-y-5 md:col-start-1 md:row-start-2">
          <div className="rounded-xl bg-brand-dark px-5 py-4 text-white sm:px-6">
            <h2 className="font-display text-lg font-medium">Phone and email</h2>
            <a
              href={`mailto:${CONTACT.marketing}`}
              className="mt-1 flex min-h-11 w-fit max-w-full items-center gap-2 text-sm font-semibold text-brand-glow hover:underline"
            >
              <Icon name="mail" size={16} />
              <span className="wrap-anywhere">{CONTACT.marketing}</span>
            </a>
            <a
              href={`tel:${CONTACT.tel}`}
              className="flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-brand-glow hover:underline"
            >
              <Icon name="phone" size={16} />
              {CONTACT.phone}
            </a>
          </div>

          <div className="border-t border-[#a2b6c6] pt-4">
            <h2 className="font-display text-lg font-medium">Gurugram office</h2>
            <p className="mt-1 text-sm text-muted">{CONTACT.company}</p>
            <OfficeAddress />
            <a
              className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              href={officeMap}
            >
              <Icon name="pin" size={16} />
              View on map
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
