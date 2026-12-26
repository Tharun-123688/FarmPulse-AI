export function Badge({ children, variant = 'mint', className = '' }) {
  const variants = {
    mint: 'bg-emerald-50 text-emerald-800 border border-emerald-200/80',
    forest: 'bg-forest-900 text-white border border-forest-900',
    dark: 'bg-emerald-950/80 text-emerald-200 border border-emerald-700/60',
    subtle: 'bg-white text-slate-700 border border-slate-200',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

