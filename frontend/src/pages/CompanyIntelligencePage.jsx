import { useCallback, useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Loader2,
  MapPin,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { getCompanyUiCopy } from '../i18n/companyLocales'
import {
  createCompanyOpportunity,
  deleteCompanyOpportunity,
  fetchCompanies,
  fetchCompanyOpportunities,
} from '../lib/api'

const INDUSTRY_KEYS = [
  'agritech-ai',
  'supply-chain',
  'dairy-iot',
  'agri-inputs',
  'irrigation-tech',
  'agribusiness',
]

const OPP_TYPES = ['internship', 'full_time', 'apprenticeship']

export function CompanyIntelligencePage() {
  const { user, token, isAuthenticated } = useAuth()
  const { language, copy, translateApiMessage } = useLanguage()
  const cCopy = getCompanyUiCopy(language)

  const [companies, setCompanies] = useState([])
  const [sourceInfo, setSourceInfo] = useState({ source: '', lastUpdated: '' })
  const [opportunities, setOpportunities] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('')

  // Company post form
  const [companyName, setCompanyName] = useState('')
  const [oppTitle, setOppTitle] = useState('')
  const [oppType, setOppType] = useState('internship')
  const [industry, setIndustry] = useState('agritech-ai')
  const [location, setLocation] = useState('')
  const [techStackText, setTechStackText] = useState('')
  const [applyUrl, setApplyUrl] = useState('')
  const [isPosting, setIsPosting] = useState(false)
  const [postError, setPostError] = useState('')
  const [postSuccess, setPostSuccess] = useState('')

  const isCompanyUser = isAuthenticated && user?.role === 'company'

  const loadCompanies = useCallback(async () => {
    setIsLoading(true)
    setErrorMsg('')
    try {
      const data = await fetchCompanies({
        search: searchQuery,
        industry: industryFilter,
        location: locationFilter,
      })
      setCompanies(Array.isArray(data.companies) ? data.companies : [])
      setSourceInfo({
        source: data.source || '',
        lastUpdated: data.lastUpdated || '',
      })
    } catch (error) {
      setErrorMsg(translateApiMessage(error?.message) || cCopy.validation.genericError)
    } finally {
      setIsLoading(false)
    }
  }, [searchQuery, industryFilter, locationFilter, translateApiMessage, cCopy.validation.genericError])

  const loadOpportunities = useCallback(async () => {
    try {
      const data = await fetchCompanyOpportunities()
      setOpportunities(Array.isArray(data.opportunities) ? data.opportunities : [])
    } catch {
      setOpportunities([])
    }
  }, [])

  useEffect(() => {
    loadCompanies()
  }, [loadCompanies])

  useEffect(() => {
    loadOpportunities()
  }, [loadOpportunities])

  const handlePostOpportunity = async (event) => {
    event.preventDefault()
    setPostError('')
    setPostSuccess('')

    const cleanCompany = companyName.trim()
    const cleanTitle = oppTitle.trim()
    const cleanLocation = location.trim()
    const cleanUrl = applyUrl.trim()
    const stackList = techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    if (cleanCompany.length < 2 || cleanCompany.length > 100) {
      setPostError(cCopy.validation.invalidCompany)
      return
    }
    if (cleanTitle.length < 4 || cleanTitle.length > 120) {
      setPostError(cCopy.validation.invalidTitle)
      return
    }
    if (cleanLocation.length < 2 || cleanLocation.length > 100) {
      setPostError(cCopy.validation.invalidLocation)
      return
    }
    if (stackList.length < 1) {
      setPostError(cCopy.validation.invalidStack)
      return
    }
    if (!/^https?:\/\/.+/i.test(cleanUrl)) {
      setPostError(cCopy.validation.invalidUrl)
      return
    }

    setIsPosting(true)
    try {
      await createCompanyOpportunity(token, {
        companyName: cleanCompany,
        title: cleanTitle,
        opportunityType: oppType,
        industry,
        location: cleanLocation,
        techStack: stackList,
        applyUrl: cleanUrl,
      })
      setCompanyName('')
      setOppTitle('')
      setLocation('')
      setTechStackText('')
      setApplyUrl('')
      setPostSuccess(cCopy.postSuccess)
      await loadOpportunities()
    } catch (error) {
      setPostError(translateApiMessage(error?.message) || cCopy.validation.genericError)
    } finally {
      setIsPosting(false)
    }
  }

  const handleDeleteOpportunity = async (id) => {
    if (!token) return
    try {
      await deleteCompanyOpportunity(token, id)
      await loadOpportunities()
    } catch (error) {
      setPostError(translateApiMessage(error?.message) || cCopy.validation.genericError)
    }
  }

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="mint">
              <Building2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{cCopy.badge}</span>
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {cCopy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {cCopy.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        {/* Source & Last Updated Banner */}
        {sourceInfo.source && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white px-5 py-3.5 text-xs text-slate-600 shadow-xs">
            <span>
              <strong className="text-forest-900">{cCopy.sourcePrefix}</strong> {sourceInfo.source}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <strong className="text-forest-900">{cCopy.updatedPrefix}</strong>{' '}
              {sourceInfo.lastUpdated}
            </span>
          </div>
        )}

        {/* Search & Filters */}
        <section className="mb-8 rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={cCopy.searchPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
              />
            </div>

            <div className="md:col-span-4">
              <select
                aria-label={cCopy.industryLabel}
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
              >
                <option value="all">{cCopy.allIndustries}</option>
                {INDUSTRY_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {cCopy.industries[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <input
                type="text"
                aria-label={cCopy.locationLabel}
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                placeholder={cCopy.locationPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
              />
            </div>
          </div>
        </section>

        {errorMsg && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Company Profiles Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center rounded-3xl border border-emerald-200 bg-white p-12 text-sm text-slate-600">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-emerald-600" aria-hidden="true" />
            <span>...</span>
          </div>
        ) : (
          <section className="grid gap-5 md:grid-cols-2">
            {companies.map((company) => (
              <article
                key={company.id}
                className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="mint">
                      {cCopy.industries[company.industry] || company.industry}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{company.location}</span>
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-forest-900">{company.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{company.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {company.techStack?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-0.5 text-xs font-medium text-forest-900"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">{cCopy.careersNote}</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-xs font-semibold text-forest-900 hover:bg-mint-50"
                    >
                      <Globe className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{cCopy.officialWebsite}</span>
                    </a>
                    <a
                      href={company.careersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <span>{cCopy.careersPortal}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {cCopy.sourcePrefix} {company.source} · {cCopy.updatedPrefix}{' '}
                    {company.lastUpdated}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Verified Opportunity Listings */}
        <section className="mt-12 space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-forest-900">{cCopy.opportunitiesTitle}</h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">{cCopy.opportunitiesSubtitle}</p>
          </div>

          {opportunities.length === 0 ? (
            <div className="rounded-3xl border border-emerald-200 bg-white p-6 text-sm text-slate-600 shadow-xs">
              {cCopy.noOpportunities}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {opportunities.map((opp) => (
                <article
                  key={opp.id}
                  className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="mint">
                        {cCopy.opportunityTypes[opp.opportunityType] || opp.opportunityType}
                      </Badge>
                      <span className="text-xs text-slate-500">{opp.location}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-forest-900">{opp.title}</h3>
                    <p className="text-sm font-semibold text-emerald-800">{opp.companyName}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {opp.techStack?.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-0.5 text-xs font-medium text-forest-900"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <a
                      href={opp.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      <span>{cCopy.applyBtn}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {isCompanyUser && opp.postedById === user?.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteOpportunity(opp.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cCopy.deleteBtn}</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {isCompanyUser && (
            <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-forest-900">{cCopy.postOpportunityTitle}</h3>
              <p className="mt-1 text-xs text-slate-500">{cCopy.postLoginHint}</p>

              <form onSubmit={handlePostOpportunity} className="mt-5 grid gap-4 sm:grid-cols-2" noValidate>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.companyNameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.oppTitleLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={oppTitle}
                    onChange={(e) => setOppTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.oppTypeLabel}
                  </label>
                  <select
                    value={oppType}
                    onChange={(e) => setOppType(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {OPP_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {cCopy.opportunityTypes[t]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.industryLabel}
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {INDUSTRY_KEYS.map((k) => (
                      <option key={k} value={k}>
                        {cCopy.industries[k]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.locationLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.techStackLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={techStackText}
                    onChange={(e) => setTechStackText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-800">
                    {cCopy.applyUrlLabel} *
                  </label>
                  <input
                    type="url"
                    required
                    value={applyUrl}
                    onChange={(e) => setApplyUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                {postError && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-800 sm:col-span-2">
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                    <span>{postError}</span>
                  </div>
                )}

                {postSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-forest-900 sm:col-span-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{postSuccess}</span>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={isPosting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-65"
                  >
                    {isPosting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>{cCopy.postingBtn}</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{cCopy.postBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
