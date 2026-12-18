import { useEffect, useRef } from 'react'
import { LEGAL } from '../../data/legal'
import { panelHeading } from '../../lib/styles'
import Icon from '../ui/Icon'

export default function LegalDialog({ policyKey, onClose }) {
  const modal = useRef(null)
  const returnFocus = useRef(null)
  const policy = policyKey ? LEGAL[policyKey] : null

  useEffect(() => {
    if (policy && !modal.current?.open) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      modal.current?.showModal()
    }
  }, [policy])

  function handleClose() {
    onClose()
    const previous = returnFocus.current
    if (previous?.getClientRects().length) previous.focus()
    else document.querySelector('[aria-controls="mobile-navigation"]')?.focus()
  }

  return (
    <dialog
      ref={modal}
      aria-labelledby="dialog-title"
      onClose={handleClose}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(680px,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-3xl border border-line bg-paper p-5 text-ink shadow-2xl backdrop:bg-ink/75 sm:p-8"
    >
      <button
        onClick={() => modal.current?.close()}
        autoFocus
        className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-mist hover:bg-line"
        aria-label="Close dialog"
      >
        <Icon name="close" />
      </button>

      {policy && (
        <>
          <h2 id="dialog-title" className={`${panelHeading} pr-12`}>
            {policy.title}
          </h2>
          {policy.sections.map((section, index) => (
            <section className="mt-5 space-y-2 text-sm leading-relaxed" key={`${section.title}-${index}`}>
              <h3 className="font-semibold">{section.title}</h3>
              {section.blocks.map((block, blockIndex) =>
                block.t === 'p' ? (
                  <p key={blockIndex}>{block.x}</p>
                ) : block.t === 'h' ? (
                  <h4 key={blockIndex} className="font-semibold">
                    {block.x}
                  </h4>
                ) : (
                  <ul
                    key={blockIndex}
                    className={`pl-5 ${block.t === 'ol' ? 'list-decimal' : 'list-disc'}`}
                  >
                    {block.x.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </>
      )}
    </dialog>
  )
}
