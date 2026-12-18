import { useRef, useState } from 'react'
import { nav } from '../../lib/site'
import { buttonMotion, press, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Picture from '../ui/Picture'

export default function Header({ path, hash }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const active = (href) =>
    href === path ? 'page' : path === '/' && hash && href === `/${hash}` ? 'location' : undefined

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <div className={`${shell} flex h-[72px] items-center justify-between gap-4`}>
        <a
          href="/"
          aria-label="aameego home"
          className={`group flex min-h-11 shrink-0 items-center ${press}`}
          onClick={() => setOpen(false)}
        >
          <Picture
            eager
            src="/assets/aameego.png"
            alt="aameego — The Heart of Community"
            className="h-auto w-[139px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-motion motion-safe:group-hover:scale-[1.035] sm:w-[164px]"
          />
        </a>

        <nav
          className="hidden items-center gap-2 md:flex lg:gap-5"
          aria-label="Main navigation"
        >
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={active(href)}
              className={`${buttonMotion} inline-flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-semibold ${
                href === '/contact'
                  ? 'border border-ink bg-ink text-white hover:border-brand-blue hover:bg-brand-blue aria-[current=page]:border-brand-green aria-[current=page]:bg-brand-green'
                  : 'text-muted hover:bg-mist hover:text-brand-blue aria-[current=location]:bg-mist aria-[current=location]:text-brand-blue'
              }`}
            >
              {label}
              {href === '/contact' && <Icon name="arrow" size={15} />}
            </a>
          ))}
        </nav>

        <button
          ref={trigger}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className={`grid size-11 place-items-center rounded-lg border border-line transition hover:bg-mist md:hidden ${press}`}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      <nav
        hidden={!open}
        id="mobile-navigation"
        className="absolute inset-x-0 top-full border-b border-line bg-white px-5 py-3 shadow-lg md:hidden motion-safe:animate-[menu-arrive_.2s_ease-out_both]"
        aria-label="Mobile navigation"
      >
        {nav.map(([label, href]) => (
          <a
            key={href}
            href={href}
            aria-current={active(href)}
            className="flex min-h-12 items-center justify-between border-b border-line px-2 text-sm font-semibold last:border-0 hover:text-brand-blue aria-[current=page]:text-brand-blue aria-[current=location]:text-brand-blue"
            onClick={() => setOpen(false)}
          >
            {label}
            <Icon name="arrow" size={16} />
          </a>
        ))}
      </nav>
    </header>
  )
}
