import { press } from '../../lib/styles'
import Icon from '../ui/Icon'

export default function BackToHome() {
  return (
    <a
      href="/#case-studies"
      className={`${press} group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-blue transition hover:underline`}
    >
      <span className="rotate-180 motion-safe:transition-[translate] motion-safe:group-hover:-translate-x-1">
        <Icon name="arrow" size={17} />
      </span>
      Back to home
    </a>
  )
}
