import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { inquiryTopics } from '../../lib/site'
import { field } from '../../lib/styles'
import Icon from '../ui/Icon'

export default function TopicPicker({ topic, select }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const picker = useRef(null)
  const trigger = useRef(null)
  const options = useRef(null)

  function show() {
    setActive(Math.max(0, inquiryTopics.indexOf(topic)))
    setOpen(true)
  }

  function close(restoreFocus = false) {
    setOpen(false)
    if (restoreFocus) trigger.current?.focus({ preventScroll: true })
  }

  function choose(index) {
    select(inquiryTopics[index])
    close(true)
  }

  useLayoutEffect(() => {
    if (open) options.current?.focus({ preventScroll: true })
  }, [open])

  useLayoutEffect(() => {
    const list = options.current
    const item = list?.children[active]
    if (!open || !list || !item) return
    if (item.offsetTop < list.scrollTop) {
      list.scrollTop = item.offsetTop
    } else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight
    }
  }, [active, open])

  useEffect(() => {
    if (!open) return
    const dismiss = (event) => {
      if (event.target instanceof Node && !picker.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  function handleKeys(event) {
    const last = inquiryTopics.length - 1
    let index

    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      choose(active)
      return
    }
    if (event.key === 'ArrowDown') index = Math.min(last, active + 1)
    else if (event.key === 'ArrowUp') index = Math.max(0, active - 1)
    else if (event.key === 'Home') index = 0
    else if (event.key === 'End') index = last
    else if (/^[a-z]$/i.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const match = inquiryTopics.findIndex((value) =>
        value.toLowerCase().startsWith(event.key.toLowerCase()),
      )
      if (match < 0) return
      index = match
    } else {
      return
    }

    event.preventDefault()
    setActive(index)
  }

  return (
    <div
      ref={picker}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          close()
        }
      }}
    >
      <span id="inquiry-topic-label" className="mb-2 block text-sm font-semibold">
        I’m interested in
      </span>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="inquiry-topics"
        aria-labelledby="inquiry-topic-label inquiry-topic-value"
        className={`${field} flex items-center justify-between gap-3 text-left font-semibold aria-expanded:border-brand-blue aria-expanded:bg-white`}
        onClick={() => (open ? close() : show())}
        onKeyDown={(event) => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault()
            show()
          }
        }}
      >
        <span id="inquiry-topic-value">{topic}</span>
        <span
          className={`text-brand-blue motion-safe:transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        >
          <Icon name="chevron" size={18} />
        </span>
      </button>

      <ul
        ref={options}
        id="inquiry-topics"
        role="listbox"
        aria-labelledby="inquiry-topic-label"
        aria-activedescendant={open ? `inquiry-topic-${active}` : undefined}
        tabIndex={-1}
        hidden={!open}
        onKeyDown={handleKeys}
        className="absolute inset-x-0 top-full z-10 mt-2 max-h-60 overflow-y-auto rounded-xl border border-[#8da4b9] bg-white p-1.5 shadow-[0_14px_34px_#11253c25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue motion-safe:animate-[menu-arrive_.2s_ease-out_both]"
      >
        {inquiryTopics.map((item, index) => (
          <li
            key={item}
            id={`inquiry-topic-${index}`}
            role="option"
            aria-selected={item === topic}
            tabIndex={-1}
            onClick={() => choose(index)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm hover:bg-mist ${
              index === active || item === topic
                ? 'bg-mist text-brand-blue'
                : 'text-ink'
            }`}
          >
            {item}
            {item === topic && <Icon name="check" size={16} />}
          </li>
        ))}
      </ul>
    </div>
  )
}
