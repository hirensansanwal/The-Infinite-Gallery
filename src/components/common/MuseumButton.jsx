import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function getClasses(variant, className) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] transition duration-500 ease-out'

  const variants = {
    light:
      'border-[rgba(111,95,70,0.18)] bg-white/40 text-gallery-ink hover:bg-gallery-ink hover:text-gallery-paper',
    dark:
      'border-white/20 bg-white/6 text-gallery-white hover:bg-gallery-white hover:text-gallery-night',
    gold: 'border-gallery-gold bg-gallery-gold text-gallery-white hover:bg-gallery-ink hover:border-gallery-ink',
  }

  return `${base} ${variants[variant]} ${className}`
}

export function MuseumButton({
  children,
  className = '',
  showArrow = false,
  to,
  type = 'button',
  variant = 'light',
  ...props
}) {
  const content = (
    <>
      <span>{children}</span>
      {showArrow ? <ArrowRight className="h-3.5 w-3.5" /> : null}
    </>
  )

  if (to) {
    return (
      <Link className={getClasses(variant, className)} to={to} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button className={getClasses(variant, className)} type={type} {...props}>
      {content}
    </button>
  )
}
