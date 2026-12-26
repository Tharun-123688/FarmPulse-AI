import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  UserPlus,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

const VALID_ROLES = ['farmer', 'student', 'company']

export function PlaceholderAuthPage({ mode = 'login' }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isAuthenticated, isCheckingAuth, login, register } = useAuth()
  const { copy, translateApiMessage } = useLanguage()

  const isRegister = mode === 'register'
  const roleParam = searchParams.get('role')
  const validRoleParam = VALID_ROLES.includes(roleParam) ? roleParam : 'farmer'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(validRoleParam)
  const [showPassword, setShowPassword] = useState(false)
  const [errorState, setErrorState] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setRole(validRoleParam)
    setErrorState(null)
  }, [mode, validRoleParam])

  useEffect(() => {
    if (!isCheckingAuth && isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isCheckingAuth, isAuthenticated, navigate])

  const resolvedError = errorState
    ? errorState.kind === 'local'
      ? copy.auth.validation[errorState.key]
      : translateApiMessage(errorState.message)
    : ''

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorState(null)

    const trimmedEmail = email.trim()
    if (isRegister && name.trim().length < 2) {
      setErrorState({ kind: 'local', key: 'nameShort' })
      return
    }
    if (!trimmedEmail) {
      setErrorState({ kind: 'local', key: 'emailRequired' })
      return
    }
    if (password.length < 8) {
      setErrorState({ kind: 'local', key: 'passwordShort' })
      return
    }

    setIsSubmitting(true)
    try {
      if (isRegister) {
        await register({
          name: name.trim(),
          email: trimmedEmail,
          password,
          role,
        })
      } else {
        await login({
          email: trimmedEmail,
          password,
        })
      }
      navigate('/dashboard')
    } catch (error) {
      if (error?.message) {
        setErrorState({ kind: 'api', message: error.message })
      } else {
        setErrorState({ kind: 'local', key: 'genericAuthFailed' })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="bg-mint-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-md sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="mint">
              {isRegister ? copy.auth.registerBadge : copy.auth.loginBadge}
            </Badge>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-forest-900">
              {isRegister ? (
                <UserPlus className="h-5 w-5" aria-hidden="true" />
              ) : (
                <LockKeyhole className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-forest-900">
            {isRegister ? copy.auth.registerTitle : copy.auth.loginTitle}
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {isRegister ? copy.auth.registerSubtitle : copy.auth.loginSubtitle}
          </p>

          {resolvedError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{resolvedError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {isRegister && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.auth.nameLabel}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.auth.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-semibold text-slate-800"
              >
                {copy.auth.emailLabel}
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.auth.emailPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-sm font-semibold text-slate-800"
              >
                {copy.auth.passwordLabel}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    isRegister
                      ? copy.auth.passwordPlaceholderRegister
                      : copy.auth.passwordPlaceholderLogin
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? copy.auth.hidePasswordAria : copy.auth.showPasswordAria
                  }
                  className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {isRegister && (
              <div>
                <label
                  htmlFor="auth-role"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.auth.roleLabel}
                </label>
                <select
                  id="auth-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                >
                  {VALID_ROLES.map((roleKey) => (
                    <option key={roleKey} value={roleKey}>
                      {copy.auth.roles[roleKey]}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer sm:text-base"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {isSubmitting
                  ? isRegister
                    ? copy.auth.submittingRegister
                    : copy.auth.submittingLogin
                  : isRegister
                  ? copy.auth.submitRegister
                  : copy.auth.submitLogin}
              </span>
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
            <Button to="/" variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.common.backToHome}</span>
            </Button>

            <Link
              to={isRegister ? '/login' : '/register'}
              className="text-sm font-semibold text-emerald-700 hover:text-forest-900"
            >
              {isRegister ? copy.auth.switchToLogin : copy.auth.switchToRegister}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
