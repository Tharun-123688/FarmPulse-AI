import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CalendarRange,
  CheckCircle2,
  CloudRain,
  CloudSun,
  Droplets,
  Info,
  Loader2,
  MapPin,
  Ruler,
  ShieldAlert,
  Sprout,
  Thermometer,
  XCircle,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { generateCropPlan } from '../lib/api'
import { useLanguage } from '../context/LanguageContext'
import {
  PLANNER_OPTIONS_I18N,
  getPlannerV2Copy,
  translateCropPlanResult,
} from '../i18n/cropPlannerTranslations'

const SOIL_KEYS = ['alluvial', 'black', 'red', 'laterite', 'loamy', 'sandy', 'clayey']
const SEASON_KEYS = ['kharif', 'rabi', 'zaid']
const WATER_KEYS = ['low', 'moderate', 'high']
const UNIT_KEYS = ['acres', 'hectares']

export function CropPlannerPage() {
  const { language, copy, translateApiMessage } = useLanguage()
  const optionsDict = PLANNER_OPTIONS_I18N[language] || PLANNER_OPTIONS_I18N.te
  const v2Copy = getPlannerV2Copy(language)

  const [stateName, setStateName] = useState('')
  const [district, setDistrict] = useState('')
  const [soilType, setSoilType] = useState('loamy')
  const [season, setSeason] = useState('kharif')
  const [waterAvailability, setWaterAvailability] = useState('moderate')
  const [landArea, setLandArea] = useState('')
  const [landUnit, setLandUnit] = useState('acres')

  const [fieldErrorKeys, setFieldErrorKeys] = useState({})
  const [errorState, setErrorState] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [planResult, setPlanResult] = useState(null)

  const localizedPlan = useMemo(
    () => translateCropPlanResult(planResult, language),
    [planResult, language]
  )

  const resolvedError = errorState
    ? errorState.kind === 'local'
      ? copy.cropPlanner.validation[errorState.key]
      : translateApiMessage(errorState.message)
    : ''

  const validateInputs = () => {
    const errors = {}
    if (stateName.trim().length < 2 || stateName.trim().length > 60) {
      errors.state = 'invalidState'
    }
    if (district.trim().length < 2 || district.trim().length > 60) {
      errors.district = 'invalidDistrict'
    }
    const numericArea = Number(landArea)
    if (!landArea || !Number.isFinite(numericArea) || numericArea <= 0 || numericArea > 100000) {
      errors.landArea = 'invalidArea'
    }
    return errors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorState(null)
    const validation = validateInputs()
    setFieldErrorKeys(validation)

    const firstKey = Object.values(validation)[0]
    if (firstKey) {
      setErrorState({ kind: 'local', key: firstKey })
      return
    }

    setIsGenerating(true)
    setPlanResult(null)
    try {
      const data = await generateCropPlan({
        state: stateName.trim(),
        district: district.trim(),
        soilType,
        season,
        waterAvailability,
        landArea: Number(landArea),
        landUnit,
      })
      setPlanResult(data)
    } catch (error) {
      if (error?.message) {
        setErrorState({ kind: 'api', message: error.message })
      } else {
        setErrorState({ kind: 'local', key: 'genericError' })
      }
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="mint">
              <CalendarRange className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{copy.cropPlanner.badge}</span>
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {copy.cropPlanner.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {copy.cropPlanner.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <section
            aria-label={copy.cropPlanner.title}
            className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
          >
            <p className="mb-5 rounded-2xl border border-emerald-100 bg-mint-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-forest-900">
              {v2Copy.ui.stepHint}
            </p>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <label
                    htmlFor="planner-state"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {copy.cropPlanner.stateLabel} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="planner-state"
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder={copy.cropPlanner.statePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                  {fieldErrorKeys.state && (
                    <p className="mt-1 text-xs text-red-600">
                      {copy.cropPlanner.validation[fieldErrorKeys.state]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="planner-district"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {copy.cropPlanner.districtLabel} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="planner-district"
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder={copy.cropPlanner.districtPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                  {fieldErrorKeys.district && (
                    <p className="mt-1 text-xs text-red-600">
                      {copy.cropPlanner.validation[fieldErrorKeys.district]}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="planner-soil"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropPlanner.soilLabel} <span className="text-red-600">*</span>
                </label>
                <select
                  id="planner-soil"
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                >
                  {SOIL_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {optionsDict.soils[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-season"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropPlanner.seasonLabel} <span className="text-red-600">*</span>
                </label>
                <select
                  id="planner-season"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                >
                  {SEASON_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {optionsDict.seasons[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-water"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropPlanner.waterLabel} <span className="text-red-600">*</span>
                </label>
                <select
                  id="planner-water"
                  value={waterAvailability}
                  onChange={(e) => setWaterAvailability(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                >
                  {WATER_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {optionsDict.water[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-area"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropPlanner.areaLabel} <span className="text-red-600">*</span>
                </label>
                <div className="mt-1.5 grid grid-cols-5 gap-2.5">
                  <input
                    id="planner-area"
                    type="number"
                    min="0.01"
                    max="100000"
                    step="0.01"
                    required
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    placeholder={copy.cropPlanner.areaPlaceholder}
                    className="col-span-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                  <select
                    aria-label={copy.cropPlanner.areaUnitAria}
                    value={landUnit}
                    onChange={(e) => setLandUnit(e.target.value)}
                    className="col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  >
                    {UNIT_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {optionsDict.units[key]}
                      </option>
                    ))}
                  </select>
                </div>
                {fieldErrorKeys.landArea && (
                  <p className="mt-1 text-xs text-red-600">
                    {copy.cropPlanner.validation[fieldErrorKeys.landArea]}
                  </p>
                )}
              </div>

              {resolvedError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{resolvedError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isGenerating}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{copy.cropPlanner.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <CalendarRange className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.cropPlanner.submitBtn}</span>
                  </>
                )}
              </button>
            </form>
          </section>

          <section
            aria-label={copy.cropPlanner.summaryTitle}
            className="space-y-6 lg:col-span-7"
          >
            {!localizedPlan ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-forest-900">
                  <Sprout className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-forest-900">
                  {copy.cropPlanner.emptyTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {copy.cropPlanner.emptyDesc}
                </p>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-mint-50 p-4 text-sm text-forest-900">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p>{copy.cropPlanner.emptyNotice}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-forest-900">
                      {copy.cropPlanner.summaryTitle}
                    </h2>
                    <Badge variant="mint">{localizedPlan.engine?.name}</Badge>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="flex items-center gap-2.5 rounded-xl bg-mint-50/70 px-3.5 py-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span className="text-slate-700">
                        <strong className="text-slate-900">
                          {localizedPlan.inputSummary.location.district},{' '}
                          {localizedPlan.inputSummary.location.state}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl bg-mint-50/70 px-3.5 py-2.5">
                      <Ruler className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span className="text-slate-700">
                        <strong className="text-slate-900">
                          {localizedPlan.inputSummary.landArea.value}{' '}
                          {localizedPlan.inputSummary.landArea.unitLabel ||
                            localizedPlan.inputSummary.landArea.unit}
                        </strong>{' '}
                        ({localizedPlan.inputSummary.landArea.acres}{' '}
                        {copy.cropPlanner.acresShort} /{' '}
                        {localizedPlan.inputSummary.landArea.hectares}{' '}
                        {copy.cropPlanner.hectaresShort})
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl bg-mint-50/70 px-3.5 py-2.5">
                      <Sprout className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span className="text-slate-700">
                        {localizedPlan.inputSummary.soilLabel} ·{' '}
                        {localizedPlan.inputSummary.seasonLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl bg-mint-50/70 px-3.5 py-2.5">
                      <Droplets className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span className="text-slate-700">
                        {localizedPlan.inputSummary.waterLabel}
                      </span>
                    </div>
                  </div>

                  {localizedPlan.landAreaGuidance?.note && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3.5 text-xs leading-relaxed text-forest-900 sm:text-sm">
                      <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <div>
                        <p className="font-bold">{v2Copy.ui.landAreaTipTitle}</p>
                        <p className="mt-0.5 text-slate-700">{localizedPlan.landAreaGuidance.note}</p>
                      </div>
                    </div>
                  )}
                </div>

                {localizedPlan.weather && (
                  <div
                    className={`rounded-3xl border p-6 shadow-sm ${
                      localizedPlan.weather.available
                        ? 'border-emerald-200 bg-white'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CloudSun className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                        <h3 className="text-base font-bold text-forest-900">
                          {localizedPlan.weather.available
                            ? v2Copy.ui.weatherTitle
                            : v2Copy.ui.weatherOfflineTitle}
                        </h3>
                      </div>
                      {localizedPlan.weather.available && (
                        <Badge variant="mint">
                          {v2Copy.weatherConditions?.[
                            localizedPlan.weather.current?.conditionKey
                          ] || localizedPlan.weather.current?.conditionKey}
                        </Badge>
                      )}
                    </div>

                    {localizedPlan.weather.available ? (
                      <>
                        <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                          <div className="rounded-2xl bg-mint-50/70 p-3">
                            <p className="flex items-center gap-1 text-slate-500">
                              <Thermometer className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                              <span>{v2Copy.ui.weatherTempNow}</span>
                            </p>
                            <p className="mt-1 text-base font-bold text-forest-900">
                              {localizedPlan.weather.current?.temperatureC ?? '—'}°C
                            </p>
                          </div>
                          <div className="rounded-2xl bg-mint-50/70 p-3">
                            <p className="text-slate-500">{v2Copy.ui.weatherRange7d}</p>
                            <p className="mt-1 text-base font-bold text-forest-900">
                              {localizedPlan.weather.forecast7d?.avgMinTempC ?? '—'}–
                              {localizedPlan.weather.forecast7d?.avgMaxTempC ?? '—'}°C
                            </p>
                          </div>
                          <div className="rounded-2xl bg-mint-50/70 p-3">
                            <p className="flex items-center gap-1 text-slate-500">
                              <CloudRain className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                              <span>{v2Copy.ui.weatherRain7d}</span>
                            </p>
                            <p className="mt-1 text-base font-bold text-forest-900">
                              {localizedPlan.weather.forecast7d?.totalRainMm ?? 0} mm
                            </p>
                          </div>
                          <div className="rounded-2xl bg-mint-50/70 p-3">
                            <p className="text-slate-500">{v2Copy.ui.weatherHumidity}</p>
                            <p className="mt-1 text-base font-bold text-forest-900">
                              {localizedPlan.weather.current?.humidityPct ?? '—'}%
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs text-slate-500">
                          {localizedPlan.weather.resolvedLocation?.name}
                          {localizedPlan.weather.resolvedLocation?.admin1
                            ? `, ${localizedPlan.weather.resolvedLocation.admin1}`
                            : ''}{' '}
                          · {v2Copy.ui.weatherSource}
                        </p>
                      </>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {v2Copy.ui.weatherOfflineBody}
                      </p>
                    )}
                  </div>
                )}

                {localizedPlan.warnings && localizedPlan.warnings.length > 0 && (
                  <div className="rounded-3xl border border-amber-300 bg-amber-50 p-6 shadow-sm">
                    <div className="flex items-center gap-2 font-bold text-amber-950">
                      <ShieldAlert className="h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                      <h3>{v2Copy.ui.warningsTitle}</h3>
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {localizedPlan.warnings.map((warning) => (
                        <li
                          key={warning.id}
                          className={`flex items-start gap-2.5 rounded-2xl border p-3 text-xs leading-relaxed sm:text-sm ${
                            warning.severity === 'high'
                              ? 'border-red-200 bg-red-50 text-red-950'
                              : 'border-amber-200 bg-white/80 text-amber-950'
                          }`}
                        >
                          <AlertTriangle
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              warning.severity === 'high' ? 'text-red-600' : 'text-amber-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{warning.message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {localizedPlan.recommendations.length === 0 ? (
                  <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
                    {copy.cropPlanner.noMatches}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {localizedPlan.recommendations.map((crop) => (
                      <article
                        key={crop.id}
                        className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-xl font-bold text-forest-900">
                                {crop.name}
                              </h3>
                              <Badge variant="subtle">{crop.category}</Badge>
                            </div>
                            <p className="mt-1 text-xs font-medium text-slate-500">
                              {copy.cropPlanner.typicalSowing} {crop.sowingWindow}
                            </p>
                          </div>

                          <Badge variant={crop.fitLabel.includes('Strong Fit') ? 'forest' : 'mint'}>
                            {crop.fitLabel}
                          </Badge>
                        </div>

                        <div className="mt-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            {copy.cropPlanner.whyRecommended}
                          </h4>
                          <ul className="mt-2.5 space-y-2">
                            {crop.reasons.map((reason) => (
                              <li
                                key={reason}
                                className="flex items-start gap-2 text-sm text-slate-700"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {crop.cautions && crop.cautions.length > 0 && (
                          <div className="mt-4 space-y-1.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                            {crop.cautions.map((caution) => (
                              <p key={caution} className="flex items-start gap-2">
                                <AlertTriangle
                                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                                  aria-hidden="true"
                                />
                                <span>{caution}</span>
                              </p>
                            ))}
                          </div>
                        )}

                        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 text-xs sm:grid-cols-4">
                          <div className="rounded-xl bg-slate-50 p-2.5">
                            <p className="text-slate-500">{copy.cropPlanner.estYield}</p>
                            <p className="mt-0.5 font-semibold text-slate-700">
                              {crop.estimates.expectedYield}
                            </p>
                          </div>
                          <div className="rounded-xl bg-slate-50 p-2.5">
                            <p className="text-slate-500">{copy.cropPlanner.estCost}</p>
                            <p className="mt-0.5 font-semibold text-slate-700">
                              {crop.estimates.cultivationCost}
                            </p>
                          </div>
                          <div className="rounded-xl bg-slate-50 p-2.5">
                            <p className="text-slate-500">{copy.cropPlanner.estPrice}</p>
                            <p className="mt-0.5 font-semibold text-slate-700">
                              {crop.estimates.marketPrice}
                            </p>
                          </div>
                          <div className="rounded-xl bg-slate-50 p-2.5">
                            <p className="text-slate-500">{copy.cropPlanner.estProfit}</p>
                            <p className="mt-0.5 font-semibold text-slate-700">
                              {crop.estimates.estimatedProfit}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {localizedPlan.unsuitableCrops && localizedPlan.unsuitableCrops.length > 0 && (
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                      <h3>{v2Copy.ui.unsuitableTitle}</h3>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {v2Copy.ui.unsuitableSubtitle}
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {localizedPlan.unsuitableCrops.map((crop) => (
                        <li
                          key={crop.id}
                          className="rounded-2xl border border-red-100 bg-red-50/50 p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900">{crop.name}</span>
                            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                              {v2Copy.ui.waterNeedPrefix}{' '}
                              {crop.waterNeedLabel || crop.waterNeed}
                            </span>
                          </div>
                          <p className="mt-1.5 leading-relaxed text-red-900">{crop.reason}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p>{localizedPlan.unavailableEstimatesNotice}</p>
                    <p className="mt-1 text-slate-500">{localizedPlan.engine?.note}</p>
                  </div>
                </div>
              </>
            )}

            <div className="text-xs text-slate-500">
              {copy.cropPlanner.needCropDoctor}{' '}
              <Link to="/crop-doctor" className="font-semibold text-emerald-700 hover:underline">
                {copy.cropPlanner.openCropDoctor}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
