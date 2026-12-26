import { useLanguage } from '../../context/LanguageContext'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'

export function AboutSection() {
  const { copy } = useLanguage()

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-forest-900 py-20 text-white sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={copy.about.eyebrow}
          title={copy.about.title}
          description={copy.about.description}
          dark
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {copy.about.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-emerald-700/60 bg-forest-950/60 p-7 transition-colors hover:border-emerald-400/60"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                  <FeatureIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-emerald-700 bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-200">
                  {pillar.badge}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/80">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
