import { shell } from '../../lib/styles'

export default function StudyChapter({ number, label, tint = false, children }) {
  return (
    <section
      aria-labelledby={`study-chapter-${number}`}
      className={`border-b border-line ${tint ? 'bg-[#edf5f6]' : 'bg-white'}`}
    >
      <div
        className={`${shell} grid gap-4 py-9 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-8`}
      >
        <div
          id={`study-chapter-${number}`}
          className="flex items-center gap-3 border-t border-line pt-3 text-sm font-semibold text-brand-blue lg:items-start"
        >
          <span className="font-display tabular-nums text-brand-green">{number}</span>
          {label}
        </div>
        <div data-reveal className="min-w-0">
          {children}
        </div>
      </div>
    </section>
  )
}
