// Shared Tailwind class recipes. Keeping them in one place keeps the visual
// language consistent across sections and pages.

export const shell = 'mx-auto w-full max-w-[1840px] px-[clamp(16px,2.6vw,44px)]'

export const press = 'motion-safe:active:scale-[.98]'

export const buttonMotion = `transition duration-250 ease-motion motion-safe:hover:-translate-y-0.5 ${press} motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-250 motion-safe:hover:[&_svg]:translate-x-0.5`

export const lift =
  'transition-[translate,scale,box-shadow,border-color,color,background-color] duration-300 ease-motion motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1'

export const primary = `${buttonMotion} inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_#315b9f25] hover:shadow-[0_14px_28px_-12px_#274eaa80] hover:brightness-110`

export const secondary = `${buttonMotion} inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand-blue hover:text-brand-blue`

export const heading =
  'font-display text-section-title font-medium tracking-[-.03em] text-balance'

export const panelHeading =
  'font-display text-panel-title font-medium tracking-[-.02em] text-balance'

export const sectionSpace = 'py-14 sm:py-20'

export const accent = 'bg-brand-ink bg-clip-text text-transparent'

export const card = 'rounded-2xl border border-line bg-white p-5 sm:p-7'

export const field =
  'min-h-12 w-full rounded-lg border border-[#8da4b9] bg-paper px-3.5 py-2.5 text-base text-ink transition-colors placeholder:text-muted hover:border-brand-blue focus:border-brand-blue focus:bg-white sm:text-sm'
