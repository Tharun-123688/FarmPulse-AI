import { useLanguage } from '../../context/LanguageContext'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'

export function TrustSection() {
  const { copy } = useLanguage()

  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="border-y border-emerald-100 bg-mint-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="intro-heading">
          <SectionHeader
            eyebrow={copy.trust.eyebrow}
            title={copy.trust.title}
            description={copy.trust.description}
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.trust.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-100 text-forest-900">
                <FeatureIcon name={pillar.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
