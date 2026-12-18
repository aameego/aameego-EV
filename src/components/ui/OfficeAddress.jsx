import { CONTACT } from '../../data/content'

export default function OfficeAddress({ light = false }) {
  return (
    <address
      className={`mt-2 text-sm leading-relaxed not-italic ${
        light ? 'text-[#d8e6ef]' : 'text-muted'
      }`}
    >
      {CONTACT.address.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </address>
  )
}
