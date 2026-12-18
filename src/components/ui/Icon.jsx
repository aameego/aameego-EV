const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  up: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  battery: (
    <>
      <rect x="3" y="6" width="16" height="12" rx="2" />
      <path d="M22 10v4M7 10v4m4-4v4" />
    </>
  ),
  wrench: (
    <path d="M21 6.5a5.5 5.5 0 0 1-7.7 5l-7 8a2.2 2.2 0 0 1-3.2-3l8-7a5.5 5.5 0 0 1 6.4-7.4l-3.2 3.2 2.4 2.4L20 4.5c.5.6.8 1.3 1 2Z" />
  ),
  route: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="19" r="2" />
      <path d="M8 5h8a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h8" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m0 3a4 4 0 0 1 4 4v2" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M12 17v4m-4 0h8" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4c0 12-3 15-9 15a6 6 0 0 1-6-6c0-6 4-9 15-9ZM3 21l11-11" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 4-7 10-7 10S5 14 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12 4 4 10-10" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <path d="m7 3 3 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 3c0 2-1 4-3 4C10 20 4 14 3 6c0-2 2-3 4-3Z" />
  ),
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {paths[name] ?? paths.check}
    </svg>
  )
}
