import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'
import { Button } from '../ui/Button'

export function AudiencesSection() {
  const { copy } = useLanguage()
  const [activeId, setActiveId] = useState('farmers')

  return (
    <section id="audiences" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={copy.audiences.eyebrow}
          title={copy.audiences.title}
          description={copy.audiences.description}
        />

        <div
          role="tablist"
          aria-label={copy.audiences.tabListAria}
          className="mx-auto mt-10 flex w-fit flex-wrap justify-center gap-2 rounded-2xl border border-emerald-100 bg-mint-50 p-1.5"
        >
          {copy.audiences.segments.map((segment) => {
            const isActive = segment.id === activeId
            return (
              <button
                key={segment.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(segment.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-forest-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white hover:text-forest-900'
                }`}
              >
                <FeatureIcon name={segment.icon} className="h-4 w-4" />
                <span>{segment.tabLabel}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {copy.audiences.segments.map((segment) => {
            const isHighlighted = segment.id === activeId
            return (
              <section
                key={segment.id}
                aria-label={segment.role}
                onClick={() => setActiveId(segment.id)}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-all duration-200 ${
                  isHighlighted
                    ? 'border-emerald-600 bg-mint-50/75 shadow-md ring-1 ring-emerald-500/20'
                    : 'border-slate-200 bg-white shadow-xs hover:border-emerald-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-forest-900 ring-1 ring-emerald-200">
                      <FeatureIcon name={segment.icon} className="h-4 w-4 text-emerald-600" />
                      {segment.role}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {segment.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {segment.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {segment.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    to={segment.ctaHref}
                    variant={isHighlighted ? 'forest' : 'secondary'}
                    className="w-full justify-between"
                  >
                    <span>{segment.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
