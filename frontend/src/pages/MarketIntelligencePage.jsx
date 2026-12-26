import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Clock,
  ExternalLink,
  Info,
  Loader2,
  MapPin,
  Search,
  Sprout,
  Store,
  TrendingUp,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { lookupMarketPrices } from '../lib/api'
import { useLanguage } from '../context/LanguageContext'
import { LOCALE_BY_LANGUAGE } from '../i18n/languages'
import { getMarketUiCopy } from '../i18n/marketLocales'

const QUICK_COMMODITIES = [
  { id: 'tomato', query: 'Tomato' },
  { id: 'onion', query: 'Onion' },
  { id: 'potato', query: 'Potato' },
  { id: 'paddy', query: 'Paddy(Dhan)(Common)' },
  { id: 'wheat', query: 'Wheat' },
  { id: 'maize', query: 'Maize' },
  { id: 'cotton', query: 'Cotton' },
  { id: 'soyabean', query: 'Soyabean' },
  { id: 'groundnut', query: 'Groundnut' },
  { id: 'bengal-gram', query: 'Bengal Gram(Gram)(Whole)' },
  { id: 'turmeric', query: 'Turmeric' },
  { id: 'chilli', query: 'Chilli Red' },
]

function formatTimestamp(rawTs, localeCode) {
  if (!rawTs) return '—'
  const parsed = Date.parse(rawTs)
  if (!Number.isFinite(parsed)) return String(rawTs)
  return new Date(parsed).toLocaleString(localeCode || 'en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function formatPrice(val, unitLabel) {
  if (val === null || val === undefined) return '—'
  return `₹${Number(val).toLocaleString('en-IN')} ${unitLabel || ''}`.trim()
}

export function MarketIntelligencePage() {
  const { language, copy, translateApiMessage } = useLanguage()
  const mCopy = getMarketUiCopy(language)
  const dateLocale = LOCALE_BY_LANGUAGE[language] || 'en-IN'

  const [commodity, setCommodity] = useState('')
  const [stateName, setStateName] = useState('')
  const [districtName, setDistrictName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorState, setErrorState] = useState(null)
  const [marketResult, setMarketResult] = useState(null)

  const resolvedError = errorState
    ? errorState.kind === 'local'
      ? mCopy.validation[errorState.key]
      : translateApiMessage(errorState.message)
    : ''

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorState(null)

    const cleanCrop = commodity.trim()
    if (cleanCrop.length < 2 || cleanCrop.length > 60) {
      setErrorState({ kind: 'local', key: 'invalidCommodity' })
      return
    }

    setIsLoading(true)
    setMarketResult(null)
    try {
      const data = await lookupMarketPrices({
        commodity: cleanCrop,
        state: stateName.trim(),
        district: districtName.trim(),
      })
      setMarketResult(data)
    } catch (error) {
      if (error?.message) {
        setErrorState({ kind: 'api', message: error.message })
      } else {
        setErrorState({ kind: 'local', key: 'genericError' })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const maxTrendPrice =
    marketResult?.trend?.points?.length > 0
      ? Math.max(...marketResult.trend.points.map((pt) => pt.avgModalPrice || 0), 1)
      : 1

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="mint">
              <BarChart3 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{mCopy.badge}</span>
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {mCopy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {mCopy.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <section
            aria-label={mCopy.title}
            className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
          >
            <p className="mb-5 rounded-2xl border border-emerald-100 bg-mint-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-forest-900">
              {mCopy.formHint}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="market-commodity"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {mCopy.cropLabel} <span className="text-red-600">*</span>
                </label>
                <input
                  id="market-commodity"
                  type="text"
                  required
                  value={commodity}
                  onChange={(e) => setCommodity(e.target.value)}
                  placeholder={mCopy.cropPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                />

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-slate-500">{mCopy.quickCropsLabel}</span>
                  {QUICK_COMMODITIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCommodity(item.query)}
                      className="cursor-pointer rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-1 text-xs font-medium text-forest-900 hover:bg-mint-100"
                    >
                      {mCopy.commodities?.[item.id] || item.query}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <label
                    htmlFor="market-state"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {mCopy.stateLabel}
                  </label>
                  <input
                    id="market-state"
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder={mCopy.statePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="market-district"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {mCopy.districtLabel}
                  </label>
                  <input
                    id="market-district"
                    type="text"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    placeholder={mCopy.districtPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                </div>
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
                disabled={isLoading}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{mCopy.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>{mCopy.submitBtn}</span>
                  </>
                )}
              </button>
            </form>
          </section>

          <section aria-label={mCopy.comparisonTitle} className="space-y-6 lg:col-span-7">
            {!marketResult ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-forest-900">
                  <Store className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-forest-900">{mCopy.emptyTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{mCopy.emptyDesc}</p>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-mint-50 p-4 text-sm text-forest-900">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p>{mCopy.emptyNotice}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm">
                  <div className="grid gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded-2xl bg-mint-50/70 p-3.5">
                      <p className="font-semibold uppercase tracking-wider text-slate-500">
                        {mCopy.sourceLabel}
                      </p>
                      <p className="mt-1 font-bold text-forest-900">{marketResult.source?.name}</p>
                    </div>
                    <div className="rounded-2xl bg-mint-50/70 p-3.5">
                      <p className="flex items-center gap-1 font-semibold uppercase tracking-wider text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>{mCopy.lastUpdatedLabel}</span>
                      </p>
                      <p className="mt-1 font-bold text-forest-900">
                        {formatTimestamp(marketResult.lastUpdated, dateLocale)}
                      </p>
                    </div>
                  </div>
                </div>

                {!marketResult.available ? (
                  <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <div className="space-y-3 text-sm text-amber-950">
                        <p className="text-base font-bold">{mCopy.statusUnavailableTitle}</p>
                        <p className="leading-relaxed text-amber-900">
                          {mCopy.statusMessages?.[marketResult.status] || marketResult.message}
                        </p>
                        {marketResult.status === 'api_key_required' && (
                          <p className="rounded-2xl border border-amber-200 bg-white/80 p-3 text-xs leading-relaxed text-amber-900">
                            {mCopy.statusKeyHint}
                          </p>
                        )}
                      </div>
                    </div>

                    {marketResult.source?.officialPortals?.length > 0 && (
                      <div className="mt-5 border-t border-amber-200 pt-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                          {mCopy.officialPortalsTitle}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {marketResult.source.officialPortals.map((portal) => (
                            <a
                              key={portal.url}
                              href={portal.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-mint-50"
                            >
                              <span>{portal.name}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {marketResult.summary && (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
                          <p className="text-xs text-slate-500">{mCopy.summaryAvgModal}</p>
                          <p className="mt-1 text-lg font-extrabold text-forest-900">
                            {formatPrice(marketResult.summary.averageModalPrice, mCopy.perQuintal)}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
                          <p className="text-xs text-slate-500">{mCopy.summaryLowest}</p>
                          <p className="mt-1 text-lg font-extrabold text-emerald-700">
                            {formatPrice(marketResult.summary.lowestModalPrice, mCopy.perQuintal)}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
                          <p className="text-xs text-slate-500">{mCopy.summaryHighest}</p>
                          <p className="mt-1 text-lg font-extrabold text-forest-900">
                            {formatPrice(marketResult.summary.highestModalPrice, mCopy.perQuintal)}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
                          <p className="text-xs text-slate-500">{mCopy.summaryMarkets}</p>
                          <p className="mt-1 text-lg font-extrabold text-forest-900">
                            {marketResult.summary.marketsCount} /{' '}
                            {marketResult.summary.districtsCount}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
                      <h2 className="text-lg font-bold text-forest-900">{mCopy.comparisonTitle}</h2>

                      {/* Mobile stacked cards */}
                      <div className="mt-4 space-y-3 md:hidden">
                        {marketResult.markets.map((row, idx) => (
                          <div
                            key={`${row.district}-${row.market}-${idx}`}
                            className="rounded-2xl border border-emerald-100 bg-mint-50/40 p-4 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-bold text-forest-900">{row.market}</p>
                                <p className="mt-0.5 flex items-center gap-1 text-slate-600">
                                  <MapPin className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                  <span>
                                    {row.district}, {row.state}
                                  </span>
                                </p>
                              </div>
                              <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-bold text-white">
                                {formatPrice(row.modalPricePerQuintal, mCopy.perQuintal)}
                              </span>
                            </div>
                            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-emerald-100 pt-2.5 text-slate-700">
                              <div>
                                <span className="text-slate-500">{mCopy.colMinPrice}: </span>
                                <strong>{formatPrice(row.minPricePerQuintal)}</strong>
                              </div>
                              <div>
                                <span className="text-slate-500">{mCopy.colMaxPrice}: </span>
                                <strong>{formatPrice(row.maxPricePerQuintal)}</strong>
                              </div>
                              <div>
                                <span className="text-slate-500">{row.arrivalDate || '—'}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Desktop responsive table */}
                      <div className="mt-4 hidden overflow-x-auto md:block">
                        <table className="w-full border-collapse text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                              <th className="py-2.5 pr-3">{mCopy.colMarket}</th>
                              <th className="py-2.5 pr-3">{mCopy.colDistrict}</th>
                              <th className="py-2.5 pr-3">{mCopy.colVariety}</th>
                              <th className="py-2.5 pr-3 text-right">{mCopy.colMinPrice}</th>
                              <th className="py-2.5 pr-3 text-right">{mCopy.colModalPrice}</th>
                              <th className="py-2.5 pr-3 text-right">{mCopy.colMaxPrice}</th>
                              <th className="py-2.5 text-right">{mCopy.colDate}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {marketResult.markets.map((row, idx) => (
                              <tr key={`${row.district}-${row.market}-${idx}`} className="hover:bg-mint-50/40">
                                <td className="py-3 pr-3 font-semibold text-forest-900">{row.market}</td>
                                <td className="py-3 pr-3 text-slate-700">
                                  {row.district}, {row.state}
                                </td>
                                <td className="py-3 pr-3 text-slate-600">
                                  {row.variety} ({row.grade})
                                </td>
                                <td className="py-3 pr-3 text-right text-slate-700">
                                  {formatPrice(row.minPricePerQuintal)}
                                </td>
                                <td className="py-3 pr-3 text-right font-bold text-emerald-700">
                                  {formatPrice(row.modalPricePerQuintal, mCopy.perQuintal)}
                                </td>
                                <td className="py-3 pr-3 text-right text-slate-700">
                                  {formatPrice(row.maxPricePerQuintal)}
                                </td>
                                <td className="py-3 text-right text-slate-500">
                                  {row.arrivalDate || '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                        <h2 className="text-lg font-bold text-forest-900">{mCopy.trendTitle}</h2>
                      </div>

                      {marketResult.trend?.available ? (
                        <div className="mt-4 space-y-3">
                          {marketResult.trend.points.map((pt) => {
                            const widthPct = Math.max(
                              8,
                              Math.round((pt.avgModalPrice / maxTrendPrice) * 100)
                            )
                            return (
                              <div key={pt.date} className="text-xs">
                                <div className="flex items-center justify-between gap-2 font-medium text-slate-800">
                                  <span>
                                    {pt.date} ({pt.sampleCount} {mCopy.trendSamples})
                                  </span>
                                  <span className="font-bold text-forest-900">
                                    {formatPrice(pt.avgModalPrice, mCopy.perQuintal)}
                                  </span>
                                </div>
                                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                  <div
                                    className="h-full rounded-full bg-emerald-600"
                                    style={{ width: `${widthPct}%` }}
                                  />
                                </div>
                              </div>
                            )
                          })}
                          <p className="pt-1 text-xs text-slate-500">{marketResult.trend.note}</p>
                        </div>
                      ) : (
                        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                          <p className="font-bold text-slate-900">{mCopy.trendUnavailableTitle}</p>
                          <p className="mt-1 leading-relaxed">{marketResult.trend?.note}</p>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Sprout className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>{copy.cropPlanner.title}:</span>
              </span>
              <Link to="/crop-planner" className="font-semibold text-emerald-700 hover:underline">
                {copy.features.openCropPlanner}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
