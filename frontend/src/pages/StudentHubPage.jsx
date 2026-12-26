import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Info,
  Lightbulb,
  Loader2,
  Lock,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { LOCALE_BY_LANGUAGE } from '../i18n/languages'
import { getStudentHubCopy } from '../i18n/studentHubLocales'
import {
  deleteStudentProject,
  fetchMyStudentProjects,
  fetchStudentHubCatalog,
  fetchStudentProjects,
  submitStudentProject,
  updateStudentProjectStatus,
} from '../lib/api'

const CATEGORY_KEYS = [
  'crop-disease-ai',
  'smart-irrigation',
  'soil-analytics',
  'market-supply-chain',
  'climate-resilience',
  'sustainable-farming',
]

const STATUS_KEYS = ['idea', 'in_progress', 'prototype', 'completed']

export function StudentHubPage() {
  const { user, token, isAuthenticated } = useAuth()
  const { language, copy, translateApiMessage } = useLanguage()
  const sCopy = getStudentHubCopy(language)
  const dateLocale = LOCALE_BY_LANGUAGE[language] || 'en-IN'

  const [activeTab, setActiveTab] = useState('showcase')
  const [catalog, setCatalog] = useState({ sampleIdeas: [], resources: [] })
  const [projects, setProjects] = useState([])
  const [myProjects, setMyProjects] = useState([])
  const [dbAvailable, setDbAvailable] = useState(true)
  const [isLoadingShowcase, setIsLoadingShowcase] = useState(true)
  const [isLoadingMy, setIsLoadingMy] = useState(false)

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Submission form
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('crop-disease-ai')
  const [status, setStatus] = useState('idea')
  const [techStackText, setTechStackText] = useState('')
  const [repoUrl, setRepoUrl] = useState('')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')
  const [showcaseError, setShowcaseError] = useState('')

  const isStudent = isAuthenticated && user?.role === 'student'

  const loadShowcase = useCallback(async () => {
    setIsLoadingShowcase(true)
    setShowcaseError('')
    try {
      const data = await fetchStudentProjects({
        search: searchQuery,
        category: categoryFilter,
        status: statusFilter,
      })
      setProjects(Array.isArray(data.projects) ? data.projects : [])
      setDbAvailable(data.databaseAvailable !== false)
    } catch (error) {
      setShowcaseError(translateApiMessage(error?.message) || sCopy.validation.genericError)
    } finally {
      setIsLoadingShowcase(false)
    }
  }, [searchQuery, categoryFilter, statusFilter, translateApiMessage, sCopy.validation.genericError])

  const loadMyProjects = useCallback(async () => {
    if (!isStudent || !token) {
      setMyProjects([])
      return
    }
    setIsLoadingMy(true)
    try {
      const data = await fetchMyStudentProjects(token)
      setMyProjects(Array.isArray(data.projects) ? data.projects : [])
    } catch {
      setMyProjects([])
    } finally {
      setIsLoadingMy(false)
    }
  }, [isStudent, token])

  useEffect(() => {
    fetchStudentHubCatalog()
      .then((data) => {
        setCatalog({
          sampleIdeas: Array.isArray(data.sampleIdeas) ? data.sampleIdeas : [],
          resources: Array.isArray(data.resources) ? data.resources : [],
        })
      })
      .catch(() => {
        // Ignore initial catalog failure cleanly
      })
  }, [])

  useEffect(() => {
    loadShowcase()
  }, [loadShowcase])

  useEffect(() => {
    loadMyProjects()
  }, [loadMyProjects])

  const handleUseTemplate = (idea) => {
    setTitle(idea.title.replace(/^Sample Idea:\s*/i, ''))
    setCategory(idea.category || 'crop-disease-ai')
    setTechStackText((idea.suggestedTechStack || []).join(', '))
    setDescription(idea.summary || '')
    setStatus('idea')
    setFormError('')
    setFormSuccess('')
    setActiveTab('submit')
  }

  const handleSubmitProject = async (event) => {
    event.preventDefault()
    setFormError('')
    setFormSuccess('')

    const cleanTitle = title.trim()
    const cleanDesc = description.trim()
    const cleanUrl = repoUrl.trim()
    const stackList = techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    if (cleanTitle.length < 4 || cleanTitle.length > 120) {
      setFormError(sCopy.validation.invalidTitle)
      return
    }
    if (cleanDesc.length < 20 || cleanDesc.length > 2000) {
      setFormError(sCopy.validation.invalidDesc)
      return
    }
    if (stackList.length < 1) {
      setFormError(sCopy.validation.invalidStack)
      return
    }
    if (cleanUrl && !/^https?:\/\/.+/i.test(cleanUrl)) {
      setFormError(sCopy.validation.invalidUrl)
      return
    }

    setIsSubmitting(true)
    try {
      await submitStudentProject(token, {
        title: cleanTitle,
        description: cleanDesc,
        category,
        techStack: stackList,
        status,
        repoUrl: cleanUrl,
      })
      setTitle('')
      setTechStackText('')
      setRepoUrl('')
      setDescription('')
      setStatus('idea')
      setFormSuccess(sCopy.submit.successMsg)
      await Promise.all([loadMyProjects(), loadShowcase()])
    } catch (error) {
      setFormError(translateApiMessage(error?.message) || sCopy.validation.genericError)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStatusChange = async (projectId, nextStatus) => {
    if (!token) return
    try {
      await updateStudentProjectStatus(token, projectId, nextStatus)
      await Promise.all([loadMyProjects(), loadShowcase()])
    } catch (error) {
      setFormError(translateApiMessage(error?.message) || sCopy.validation.genericError)
    }
  }

  const handleDeleteProject = async (projectId) => {
    if (!token) return
    try {
      await deleteStudentProject(token, projectId)
      await Promise.all([loadMyProjects(), loadShowcase()])
    } catch (error) {
      setFormError(translateApiMessage(error?.message) || sCopy.validation.genericError)
    }
  }

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="mint">
              <GraduationCap className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{sCopy.badge}</span>
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {sCopy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {sCopy.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        {/* Navigation tabs */}
        <div
          role="tablist"
          aria-label={sCopy.title}
          className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-emerald-200 bg-white p-2 shadow-xs"
        >
          {[
            { id: 'showcase', label: sCopy.tabs.showcase, Icon: FolderGit2 },
            { id: 'submit', label: sCopy.tabs.submit, Icon: PlusCircle },
            { id: 'ideas', label: sCopy.tabs.ideas, Icon: Lightbulb },
            { id: 'resources', label: sCopy.tabs.resources, Icon: BookOpen },
          ].map(({ id, label, Icon }) => {
            const selected = activeTab === id
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
                  selected
                    ? 'bg-forest-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-mint-50 hover:text-forest-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        {/* TAB 1: Project Showcase */}
        {activeTab === 'showcase' && (
          <section className="space-y-6">
            <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm">
              <div className="grid gap-3 md:grid-cols-12">
                <div className="relative md:col-span-6">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={sCopy.showcase.searchPlaceholder}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    aria-label={sCopy.submit.categoryLabel}
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  >
                    <option value="all">{sCopy.showcase.allCategories}</option>
                    {CATEGORY_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {sCopy.categories[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3">
                  <select
                    aria-label={sCopy.submit.statusLabel}
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                  >
                    <option value="all">{sCopy.showcase.allStatuses}</option>
                    {STATUS_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {sCopy.statuses[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {!dbAvailable && (
              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                <p>{sCopy.showcase.dbOffline}</p>
              </div>
            )}

            {showcaseError && (
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                <p>{showcaseError}</p>
              </div>
            )}

            {isLoadingShowcase ? (
              <div className="flex items-center justify-center rounded-3xl border border-emerald-200 bg-white p-12 text-sm text-slate-600">
                <Loader2 className="mr-2 h-5 w-5 animate-spin text-emerald-600" aria-hidden="true" />
                <span>...</span>
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
                <FolderGit2 className="mx-auto h-10 w-10 text-emerald-600/70" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-forest-900">
                  {sCopy.showcase.emptyTitle}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">{sCopy.showcase.emptyDesc}</p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button variant="primary" size="sm" onClick={() => setActiveTab('submit')}>
                    {sCopy.tabs.submit}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setActiveTab('ideas')}>
                    {sCopy.tabs.ideas}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {projects.map((proj) => (
                  <article
                    key={proj.id}
                    className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="mint">
                          {sCopy.categories[proj.category] || proj.category}
                        </Badge>
                        <span className="rounded-full bg-forest-900 px-3 py-0.5 text-xs font-semibold text-white">
                          {sCopy.statuses[proj.status] || proj.status}
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg font-bold text-forest-900">{proj.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {proj.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.techStack?.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-0.5 text-xs font-medium text-forest-900"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <span>
                        {sCopy.showcase.submittedBadge} · {sCopy.showcase.byAuthor}{' '}
                        <strong className="text-slate-700">{proj.authorName}</strong>
                        {proj.createdAt
                          ? ` · ${new Date(proj.createdAt).toLocaleDateString(dateLocale)}`
                          : ''}
                      </span>

                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                        >
                          <span>{sCopy.showcase.viewRepo}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: Submit & My Projects (RBAC Protected) */}
        {activeTab === 'submit' && (
          <section className="space-y-6">
            {!isAuthenticated ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h2 className="text-xl font-bold text-forest-900">
                      {sCopy.submit.loginTitle}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {sCopy.submit.loginBody}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button to="/login" variant="primary" size="sm">
                        {sCopy.submit.loginBtn}
                      </Button>
                      <Button to="/register?role=student" variant="secondary" size="sm">
                        {sCopy.submit.registerStudentBtn}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : !isStudent ? (
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 shadow-sm">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
                  <div>
                    <h2 className="text-xl font-bold text-amber-950">
                      {sCopy.submit.roleRestrictedTitle}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-amber-900">
                      {sCopy.submit.roleRestrictedBody.replace(
                        '{role}',
                        copy.auth?.roles?.[user.role] || user.role
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
                  <h2 className="text-xl font-bold text-forest-900">{sCopy.submit.formTitle}</h2>

                  <form onSubmit={handleSubmitProject} className="mt-5 space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="student-proj-title"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {sCopy.submit.titleLabel} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="student-proj-title"
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={sCopy.submit.titlePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="student-proj-category"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          {sCopy.submit.categoryLabel}
                        </label>
                        <select
                          id="student-proj-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                        >
                          {CATEGORY_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {sCopy.categories[key]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="student-proj-status"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          {sCopy.submit.statusLabel}
                        </label>
                        <select
                          id="student-proj-status"
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                        >
                          {STATUS_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {sCopy.statuses[key]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="student-proj-stack"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {sCopy.submit.techStackLabel} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="student-proj-stack"
                        type="text"
                        required
                        value={techStackText}
                        onChange={(e) => setTechStackText(e.target.value)}
                        placeholder={sCopy.submit.techStackPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-proj-repo"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {sCopy.submit.repoLabel}
                      </label>
                      <input
                        id="student-proj-repo"
                        type="url"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        placeholder={sCopy.submit.repoPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-proj-desc"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {sCopy.submit.descLabel} <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="student-proj-desc"
                        rows={4}
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={sCopy.submit.descPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                      />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <span>{formError}</span>
                      </div>
                    )}

                    {formSuccess && (
                      <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-forest-900">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{formSuccess}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>{sCopy.submit.submittingBtn}</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="h-4 w-4" aria-hidden="true" />
                          <span>{sCopy.submit.submitBtn}</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>

                <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
                  <h2 className="text-xl font-bold text-forest-900">
                    {sCopy.submit.myProjectsTitle}
                  </h2>

                  {isLoadingMy ? (
                    <div className="mt-6 flex items-center text-sm text-slate-500">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>...</span>
                    </div>
                  ) : myProjects.length === 0 ? (
                    <p className="mt-4 rounded-2xl border border-emerald-100 bg-mint-50/70 p-4 text-sm text-slate-600">
                      {sCopy.submit.myProjectsEmpty}
                    </p>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {myProjects.map((proj) => (
                        <div
                          key={proj.id}
                          className="rounded-2xl border border-emerald-100 bg-mint-50/40 p-4 text-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-bold text-forest-900">{proj.title}</h3>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {sCopy.categories[proj.category] || proj.category}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(proj.id)}
                              aria-label={sCopy.submit.deleteBtn}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{sCopy.submit.deleteBtn}</span>
                            </button>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-emerald-100 pt-3">
                            <label
                              htmlFor={`status-${proj.id}`}
                              className="text-xs font-semibold text-slate-700"
                            >
                              {sCopy.submit.updateStatusLabel}
                            </label>
                            <select
                              id={`status-${proj.id}`}
                              value={proj.status}
                              onChange={(e) => handleStatusChange(proj.id, e.target.value)}
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                            >
                              {STATUS_KEYS.map((key) => (
                                <option key={key} value={key}>
                                  {sCopy.statuses[key]}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 3: Sample Project Idea Library */}
        {activeTab === 'ideas' && (
          <section className="space-y-6">
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <p className="font-bold">{sCopy.ideas.noticeTitle}</p>
                <p className="mt-0.5 text-amber-900">{sCopy.ideas.noticeBody}</p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {catalog.sampleIdeas.map((idea) => (
                <article
                  key={idea.id}
                  className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="subtle">{sCopy.ideas.sampleBadge}</Badge>
                      <span className="text-xs font-semibold text-emerald-700">
                        {sCopy.ideas.difficultyLabel} {idea.difficulty}
                      </span>
                    </div>
                    <h2 className="mt-3 text-base font-bold text-forest-900">{idea.title}</h2>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {sCopy.categories[idea.category] || idea.category}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{idea.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {idea.suggestedTechStack?.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-0.5 text-xs font-medium text-forest-900"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isStudent && (
                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => handleUseTemplate(idea)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-300 bg-mint-50 px-3.5 py-2 text-xs font-semibold text-forest-900 hover:bg-mint-100"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>{sCopy.ideas.useTemplate}</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: Verified Research & Open Data Resources */}
        {activeTab === 'resources' && (
          <section className="space-y-6">
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 text-sm text-forest-900 shadow-xs">
              <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <div>
                <p className="font-bold">{sCopy.resources.noticeTitle}</p>
                <p className="mt-0.5 text-slate-600">{sCopy.resources.noticeBody}</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {catalog.resources.map((res) => (
                <article
                  key={res.id}
                  className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="mint">{res.type}</Badge>
                      <span className="text-xs font-medium text-slate-500">{res.identifier}</span>
                    </div>
                    <h2 className="mt-3 text-base font-bold text-forest-900">{res.title}</h2>
                    <p className="mt-1 text-xs font-semibold text-emerald-800">
                      {res.authorsOrOrg}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{res.summary}</p>
                  </div>

                  <div className="mt-5 pt-2">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
                    >
                      <span>{sCopy.resources.openLink}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
