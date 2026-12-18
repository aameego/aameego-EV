import { useState } from 'react'
import { CONTACT } from '../../data/content'
import { field, panelHeading, primary } from '../../lib/styles'
import Icon from '../ui/Icon'
import TopicPicker from './TopicPicker'

export default function Inquiry({ intent }) {
  const [topic, setTopic] = useState(intent)

  function openEmail(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = String(form.get('message')).trim()

    if (!message) {
      const input = event.currentTarget.elements.namedItem('message')
      input.setCustomValidity('Enter a short message about your enquiry.')
      input.reportValidity()
      return
    }

    const subject = encodeURIComponent(`aameego enquiry: ${topic}`)
    const body = encodeURIComponent(
      `Name: ${String(form.get('name')).trim()}\r\nCity: ${String(form.get('city')).trim()}\r\n\r\n${message.replace(/\r?\n/g, '\r\n')}`,
    )
    window.location.href = `mailto:${CONTACT.marketing}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <h2 id="inquiry-title" className={panelHeading}>
        Write to us
      </h2>
      <form onSubmit={openEmail} className="mt-5 grid gap-4">
        <TopicPicker topic={topic} select={setTopic} />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-semibold">
            Full name
            <input
              required
              name="name"
              autoComplete="name"
              className={field}
              maxLength={100}
              pattern={'.*\\S.*'}
            />
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-semibold">
            City
            <input
              required
              name="city"
              autoComplete="address-level2"
              className={field}
              maxLength={100}
              pattern={'.*\\S.*'}
            />
          </label>
        </div>

        <div className="grid gap-2.5">
          <label htmlFor="inquiry-message" className="text-sm font-semibold">
            Your enquiry
          </label>
          <textarea
            id="inquiry-message"
            required
            name="message"
            rows={4}
            onChange={(event) => event.currentTarget.setCustomValidity('')}
            maxLength={1000}
            aria-describedby="inquiry-guidance"
            className={`${field} resize-y`}
          />
          <p id="inquiry-guidance" className="text-sm text-muted">
            Don’t include ID, payment details or passwords.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
          <button type="submit" className={primary} aria-describedby="inquiry-email-guidance">
            Send enquiry <Icon name="mail" size={17} />
          </button>
          <p id="inquiry-email-guidance" className="text-sm text-muted">
            Opens a draft in your email app.
          </p>
        </div>
      </form>
    </>
  )
}
