import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Languages, LogOut, Mail, ShieldCheck, Sprout, User } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { LOCALE_BY_LANGUAGE } from '../i18n/languages'

export function DashboardPage() {
  const { user, isAuthenticated, isCheckingAuth, logout } = useAuth()
  const { language, copy } = useLanguage()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isCheckingAuth && !isAuthenticated) {
      navigate('/login', { replace: true })
    }
  }, [isCheckingAuth, isAuthenticated, navigate])

  if (isCheckingAuth || !user) {
    return (
      <main className="bg-mint-50/50 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center text-sm font-medium text-slate-600">
          {copy.dashboard.verifying}
        </div>
      </main>
    )
  }

  const formattedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(LOCALE_BY_LANGUAGE[language] || 'en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : copy.dashboard.justJoined

  return (
    <main className="bg-mint-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-md sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <Badge variant="mint">{copy.dashboard.badge}</Badge>
              <h1 className="mt-3 text-3xl font-extrabold text-forest-900">
                {copy.dashboard.welcomePrefix} {user.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {copy.dashboard.subtitle}
              </p>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                logout()
                navigate('/login')
              }}
            >
              <LogOut className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>{copy.common.logout}</span>
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-100 bg-mint-50/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                <User className="h-4 w-4" aria-hidden="true" />
                <span>{copy.dashboard.accountNameLabel}</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-900">{user.name}</p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-mint-50/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.dashboard.emailLabel}</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-900">{user.email}</p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-mint-50/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{copy.dashboard.roleLabel}</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-900">
                {copy.auth.roles[user.role] || user.role}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-mint-50/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{copy.dashboard.memberSinceLabel}</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-900">{formattedDate}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-mint-50 p-5 text-sm text-forest-900">
              <div className="flex items-start gap-3">
                <Sprout className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">{copy.dashboard.cropDoctorTitle}</p>
                  <p className="mt-1 text-slate-700">{copy.dashboard.cropDoctorDesc}</p>
                </div>
              </div>
              <div>
                <Button to="/crop-doctor" variant="primary" size="sm">
                  {copy.dashboard.cropDoctorCta}
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-mint-50 p-5 text-sm text-forest-900">
              <div className="flex items-start gap-3">
                <Sprout className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">{copy.dashboard.cropPlannerTitle}</p>
                  <p className="mt-1 text-slate-700">{copy.dashboard.cropPlannerDesc}</p>
                </div>
              </div>
              <div>
                <Button to="/crop-planner" variant="forest" size="sm">
                  {copy.dashboard.cropPlannerCta}
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-mint-50 p-5 text-sm text-forest-900">
              <div className="flex items-start gap-3">
                <Languages className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">{copy.dashboard.assistantTitle}</p>
                  <p className="mt-1 text-slate-700">{copy.dashboard.assistantDesc}</p>
                </div>
              </div>
              <div>
                <Button to="/farmer-assistant" variant="secondary" size="sm">
                  {copy.dashboard.assistantCta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
