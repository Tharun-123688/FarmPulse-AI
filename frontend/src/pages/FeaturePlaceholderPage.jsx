import { useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getMarketUiCopy } from '../i18n/marketLocales'
import { getStudentHubCopy } from '../i18n/studentHubLocales'
import { getCompanyUiCopy } from '../i18n/companyLocales'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { FeatureIcon } from '../components/ui/FeatureIcon'

export function FeaturePlaceholderPage() {
  const { slug } = useParams()
  const { language, copy } = useLanguage()
  const marketCopy = getMarketUiCopy(language)
  const studentCopy = getStudentHubCopy(language)
  const companyCopy = getCompanyUiCopy(language)
  const feature = copy.features.items.find((item) => item.slug === slug)

  if (!feature) {
    return (
      <main className="bg-mint-50/50 py-20">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold text-forest-900">
            {copy.featurePreview.notFoundTitle}
          </h1>
          <p className="mt-3 text-slate-600">
            {copy.featurePreview.notFoundDesc}
          </p>
          <div className="mt-6">
            <Button to="/" variant="forest">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.common.backToHome}</span>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-mint-50/50 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-md sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="mint">
              {copy.featurePreview.badgePrefix} · {feature.tag}
            </Badge>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-100 text-forest-900">
              <FeatureIcon name={feature.icon} className="h-6 w-6" />
            </div>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-forest-900">
            {feature.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {feature.summary}
          </p>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              {copy.featurePreview.plannedScopeHeading}
            </h2>
            <ul className="mt-4 space-y-3">
              {feature.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-mint-50 p-4 text-sm text-forest-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <p>{copy.featurePreview.placeholderNotice}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {feature.slug === 'ai-crop-doctor' && (
              <Button to="/crop-doctor" variant="primary">
                <span>{copy.features.openCropDoctor}</span>
              </Button>
            )}
            {feature.slug === 'smart-crop-planner' && (
              <Button to="/crop-planner" variant="primary">
                <span>{copy.features.openCropPlanner}</span>
              </Button>
            )}
            {feature.slug === 'market-intelligence' && (
              <Button to="/market-intelligence" variant="primary">
                <span>{marketCopy.openFeatureCta}</span>
              </Button>
            )}
            {feature.slug === 'student-innovation-hub' && (
              <Button to="/student-hub" variant="primary">
                <span>{studentCopy.openFeatureCta}</span>
              </Button>
            )}
            {feature.slug === 'company-intelligence' && (
              <Button to="/company-intelligence" variant="primary">
                <span>{companyCopy.openFeatureCta}</span>
              </Button>
            )}
            {feature.slug === 'multilingual-ai-assistant' && (
              <Button to="/farmer-assistant" variant="primary">
                <span>{copy.features.openFarmerAssistant}</span>
              </Button>
            )}
            <Button to="/" variant="forest">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.common.backToHome}</span>
            </Button>
            <Button to="/register" variant="secondary">
              {copy.featurePreview.registerPreviewCta}
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
