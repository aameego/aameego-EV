import { shell } from '../../lib/styles'
import Label from '../ui/Label'

export default function PageIntro({ label, title, preserveCase = false, children }) {
  return (
    <div className="border-b border-line bg-[linear-gradient(110deg,#eef7f3,#edf2fc)]">
      <div className={`${shell} py-12 sm:py-16`}>
        <Label preserveCase={preserveCase}>{label}</Label>
        <h1 className="mt-4 max-w-4xl font-display text-hero-title font-medium tracking-tight text-balance">
          {title}
        </h1>
        <div className="mt-4 max-w-[68ch] leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  )
}
