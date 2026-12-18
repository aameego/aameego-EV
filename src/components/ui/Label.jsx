export default function Label({ children, light = false, preserveCase = false }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-sm font-semibold ${
        preserveCase ? 'normal-case tracking-[.06em]' : 'uppercase tracking-[.1em]'
      } ${
        light ? 'text-brand-glow' : 'text-brand-green'
      }`}
    >
      <span className="block h-px w-6 bg-current" />
      {children}
    </p>
  )
}
