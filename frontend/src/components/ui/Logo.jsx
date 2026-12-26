import { Link } from 'react-router-dom'

export function Logo({ inverted = false }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 rounded-lg"
      aria-label="FarmPulse AI Home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${
          inverted
            ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
            : 'bg-forest-900 text-white'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M19.5 4.5C12.5 4.5 6.5 8.5 5 15.5C4.6 17.3 4.8 18.8 5.2 19.5C6 19.8 7.5 19.9 9.2 19.4C16 17.6 19.5 11.8 19.5 4.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 19.5L9.5 14.5L11.8 16.5L14.5 11.5L16.5 13.5"
            stroke="#4ADE80"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-forest-900'
          }`}
        >
          FarmPulse <span className={inverted ? 'text-emerald-400' : 'text-emerald-600'}>AI</span>
        </span>
      </span>
    </Link>
  )
}

