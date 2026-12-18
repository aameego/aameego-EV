import { useState } from 'react'
import { FAQ } from '../../data/content'
import { stagger } from '../../lib/site'
import { heading, press, shell } from '../../lib/styles'
import Icon from '../ui/Icon'
import Label from '../ui/Label'

export default function Questions() {
  const [open, setOpen] = useState(null)

  return (
    <section
      id="faq"
      className={`${shell} grid gap-7 pb-14 sm:pb-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}
    >
      <div data-reveal>
        <Label>Before you rent</Label>
        <h2 className={`${heading} mt-4`}>Frequently asked questions</h2>
      </div>

      <div className="space-y-2.5">
        {FAQ.map((item, index) => (
          <div
            key={item.q}
            data-reveal
            style={stagger(index)}
            className={`rounded-2xl border bg-white transition-colors hover:border-brand-blue ${
              open === index ? 'border-[#8da4b9]' : 'border-line'
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`answer-${index}`}
                onClick={() => setOpen(open === index ? null : index)}
                className={`group flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-base font-semibold sm:px-5 ${press}`}
              >
                {item.q}
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full bg-mist text-brand-blue transition duration-300 ease-motion group-hover:bg-brand-blue group-hover:text-white ${
                    open === index ? 'rotate-45' : ''
                  }`}
                >
                  <Icon name="plus" size={17} />
                </span>
              </button>
            </h3>
            <div
              id={`answer-${index}`}
              aria-hidden={open !== index}
              inert={open !== index}
              className={`grid ease-motion motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${
                open === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-5 text-sm leading-relaxed text-muted sm:px-5">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
