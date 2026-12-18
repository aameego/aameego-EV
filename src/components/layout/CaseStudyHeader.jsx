import { shell } from '../../lib/styles'
import Picture from '../ui/Picture'

export default function CaseStudyHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className={`${shell} flex min-h-[72px] items-center py-2`}>
        <Picture
          eager
          src="/assets/aameego.png"
          alt="aameego — The Heart of Community"
          className="h-auto w-[139px] sm:w-[164px]"
        />
      </div>
    </header>
  )
}
