import { Link } from 'react-router-dom'

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 cursor-pointer'

  const variants = {
    primary:
      'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 hover:shadow-md active:translate-y-px',
    forest:
      'bg-forest-900 text-white shadow-sm hover:bg-emerald-950 hover:shadow-md active:translate-y-px',
    secondary:
      'bg-white text-forest-900 border border-emerald-200 shadow-xs hover:bg-mint-50 hover:border-emerald-300',
    ghost:
      'text-slate-700 hover:text-forest-900 hover:bg-mint-50',
    outlineLight:
      'border border-white/30 bg-white/10 text-white backdrop-blur-xs hover:bg-white/20',
  }

  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm sm:text-base',
    lg: 'px-6 py-3.5 text-base',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

