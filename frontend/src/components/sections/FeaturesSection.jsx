import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getMarketUiCopy } from '../../i18n/marketLocales'
import { getStudentHubCopy } from '../../i18n/studentHubLocales'
import { getCompanyUiCopy } from '../../i18n/companyLocales'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'

export function FeaturesSection() {
  const { language, copy } = useLanguage()
  const marketCopy = getMarketUiCopy(language)
  const studentCopy = getStudentHubCopy(language)
  const companyCopy = getCompanyUiCopy(language)

  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={copy.features.eyebrow}
          title={copy.features.title}
          description={copy.features.description}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.features.items.map((feature) => (
            <article
              key={feature.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint-50 text-emerald-600 ring-1 ring-emerald-200/70 transition-colors group-hover:bg-forest-900 group-hover:text-white">
                    <FeatureIcon name={feature.icon} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-semibold text-forest-900">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {feature.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {feature.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to={
                    feature.slug === 'ai-crop-doctor'
                      ? '/crop-doctor'
                      : feature.slug === 'smart-crop-planner'
                      ? '/crop-planner'
                      : feature.slug === 'market-intelligence'
                      ? '/market-intelligence'
                      : feature.slug === 'student-innovation-hub'
                      ? '/student-hub'
                      : feature.slug === 'company-intelligence'
                      ? '/company-intelligence'
                      : feature.slug === 'multilingual-ai-assistant'
                      ? '/farmer-assistant'
                      : `/features/${feature.slug}`
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 transition-colors hover:text-emerald-600"
                >
                  <span>
                    {feature.slug === 'ai-crop-doctor'
                      ? copy.features.openCropDoctor
                      : feature.slug === 'smart-crop-planner'
                      ? copy.features.openCropPlanner
                      : feature.slug === 'market-intelligence'
                      ? marketCopy.openFeatureCta
                      : feature.slug === 'student-innovation-hub'
                      ? studentCopy.openFeatureCta
                      : feature.slug === 'company-intelligence'
                      ? companyCopy.openFeatureCta
                      : feature.slug === 'multilingual-ai-assistant'
                      ? copy.features.openFarmerAssistant
                      : copy.features.previewScope}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
