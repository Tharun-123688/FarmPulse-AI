import { useLanguage } from '../../context/LanguageContext'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'

export function HowItWorksSection() {
  const { copy } = useLanguage()

  return (
    <section
      id="how-it-works"
      className="bg-mint-50/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={copy.howItWorks.eyebrow}
          title={copy.howItWorks.title}
          description={copy.howItWorks.description}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.howItWorks.steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-sm font-bold text-white">
                  {item.step}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-50 text-emerald-600">
                  <FeatureIcon name={item.icon} className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
