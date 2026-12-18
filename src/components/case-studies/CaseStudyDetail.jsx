import { ASSET_BASE } from '../../data/content'
import { stagger } from '../../lib/site'
import { heading, panelHeading, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'
import Picture from '../ui/Picture'
import BackToHome from './BackToHome'
import StudyChapter from './StudyChapter'

export default function CaseStudyDetail({ study }) {
  return (
    <article>
      <div className="border-b border-line bg-[linear-gradient(115deg,#edf7f3,#eaf1fc)]">
        <div className={`${shell} py-6 sm:py-10`}>
          <div className="mb-3 sm:mb-5">
            <BackToHome />
          </div>
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="motion-safe:animate-[rise_.6s_ease-out_both]">
              <Label preserveCase={study.clientName.toLowerCase().includes('aameego')}>
                {study.clientName}
              </Label>
              <h1 className="mt-3 max-w-[23ch] font-display text-page-title font-medium tracking-tight text-balance">
                {study.name}
              </h1>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">{study.summary}</p>
            </div>
            <figure className="group overflow-hidden rounded-xl border border-line bg-white motion-safe:animate-[rise_.65s_.08s_ease-out_both]">
              <div className="overflow-hidden">
                <Picture
                  src={ASSET_BASE + study.image}
                  alt={study.imageAlt}
                  eager
                  className="aspect-[16/10] w-full bg-mist object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-motion motion-safe:group-hover:scale-[1.035]"
                />
              </div>
              {study.imageCaption && (
                <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
                  {study.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white">
        <dl
          className={`${shell} grid grid-cols-2 gap-4 py-5 ${
            study.meta.length === 4
              ? 'sm:grid-cols-4'
              : 'sm:grid-cols-3 lg:grid-cols-5'
          }`}
        >
          {study.meta.map(([key, value]) => (
            <div key={key}>
              <dt className="text-sm text-muted">{key}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <StudyChapter number="01" label={study.product ? 'About the product' : 'About the client'}>
        <h2 className={heading}>{study.product ? 'Product context' : 'Client context'}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{study.client}</p>
        {study.role && (
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            <strong className="text-ink">KarPragati’s role:</strong> {study.role}
          </p>
        )}
      </StudyChapter>

      <StudyChapter number="02" label="Business situation" tint>
        <h2 className={heading}>{study.challengeTitle}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{study.challenge}</p>
        <ul className="mt-5 space-y-2">
          {study.goals.map((goal) => (
            <li key={goal} className="flex items-start gap-2 text-muted">
              <span className="mt-0.5 text-brand-green">
                <Icon name="check" size={18} />
              </span>
              {goal}
            </li>
          ))}
        </ul>
      </StudyChapter>

      <StudyChapter number="03" label="The solution">
        <h2 className={heading}>{study.approachTitle}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{study.approach}</p>
        <ol
          className={`mt-5 grid overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-2 ${
            study.steps.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5'
          }`}
        >
          {study.steps.map(({ title, text }, index) => (
            <li
              data-reveal
              style={stagger(index)}
              className="group border border-line/60 bg-white p-4 transition-colors hover:bg-paper lg:p-5"
              key={title}
            >
              <span className="inline-block text-sm font-semibold tabular-nums text-brand-green motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </StudyChapter>

      <StudyChapter number="04" label="The impact" tint>
        <h2 className={heading}>{study.deliveryTitle}</h2>
        <ul className="mt-5 grid overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-2 xl:grid-cols-4">
          {study.delivered.map(({ title, text, icon }, index) => (
            <li
              data-reveal
              style={stagger(index)}
              className="group border border-line/60 bg-white p-4 transition-colors hover:bg-paper lg:p-5"
              key={title}
            >
              <span className="inline-flex text-brand-green motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6">
                <Icon name={icon} size={19} />
              </span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-2xl bg-brand-dark p-5 text-white sm:p-8">
          <Label light>Key result</Label>
          <h3 className={`${panelHeading} mt-3 max-w-2xl`}>{study.outcomeTitle}</h3>
          <dl
            className={`mt-5 grid gap-3 sm:grid-cols-2 ${
              study.results.length === 3 ? 'lg:grid-cols-3' : 'xl:grid-cols-4'
            }`}
          >
            {study.results.map(([label, value]) => (
              <div
                className="rounded-xl border border-white/30 bg-white/10 p-3"
                key={label}
              >
                <dt className="font-semibold text-brand-glow">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-white">{study.note}</p>
        </div>
      </StudyChapter>
    </article>
  )
}
