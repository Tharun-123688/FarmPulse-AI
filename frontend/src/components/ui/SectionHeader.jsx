import { Badge } from './Badge'

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <Badge variant={dark ? 'dark' : 'mint'}>{eyebrow}</Badge>
      )}
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed sm:text-lg ${
            dark ? 'text-emerald-100/85' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

