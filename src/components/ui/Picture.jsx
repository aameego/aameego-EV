import { useState } from 'react'
import Icon from './Icon'

export default function Picture({
  src,
  alt,
  className = '',
  eager = false,
  fallback,
}) {
  const [errors, setErrors] = useState(0)
  const image = errors === 0 ? { src, alt } : errors === 1 ? fallback : undefined

  return image ? (
    <img
      className={className}
      src={image.src}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      onError={() => setErrors((count) => count + 1)}
    />
  ) : (
    <div
      className={`${className} grid place-content-center justify-items-center gap-2 bg-mist p-5 text-center text-sm font-semibold text-brand-blue`}
    >
      <Icon name="bolt" />
      <span>Image unavailable</span>
    </div>
  )
}
