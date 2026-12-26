import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Globe, Menu, X, ChevronDown, LogOut, User } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { SUPPORTED_LANGUAGES, useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langMenuRef = useRef(null)
  const { language, setLanguage, copy } = useLanguage()
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const navItems = [
    { label: copy.nav.home, sectionId: 'home' },
    { label: copy.nav.features, sectionId: 'features' },
    { label: copy.nav.about, sectionId: 'about' },
    { label: copy.nav.contact, sectionId: 'contact' },
  ]

  const currentLang =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) ||
    SUPPORTED_LANGUAGES[0]

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return
    }
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSectionNav(item.sectionId)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-mint-50 hover:text-forest-900 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language selector */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={copy.common.selectLanguageAria}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:bg-mint-50 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>{currentLang.label}</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 mt-2 max-h-80 w-48 overflow-y-auto rounded-xl border border-emerald-100 bg-white p-1.5 shadow-lg"
                >
                  {SUPPORTED_LANGUAGES.map((item) => {
                    const active = item.code === language
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setLanguage(item.code)
                          setLangOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${active
                            ? 'bg-mint-100 font-semibold text-forest-900'
                            : 'text-slate-700 hover:bg-mint-50'
                          }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-slate-500">{item.short}</span>
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {isAuthenticated && user ? (
            <>
              <Button to="/dashboard" variant="secondary" size="sm">
                <User className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{user.name}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout()
                  navigate('/')
                }}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{copy.common.logout}</span>
              </Button>
            </>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                {copy.nav.login}
              </Button>
              <Button to="/register" variant="primary" size="sm">
                {copy.nav.register}
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.common.closeMenuAria : copy.common.openMenuAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-mint-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-emerald-100 bg-white lg:hidden"
          >
            <div className="space-y-4 px-4 py-5 sm:px-6">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.sectionId}
                    type="button"
                    onClick={() => handleSectionNav(item.sectionId)}
                    className="rounded-xl px-3.5 py-2.5 text-left text-base font-medium text-slate-700 hover:bg-mint-50 hover:text-forest-900 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="border-t border-slate-100 pt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {copy.common.languageLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SUPPORTED_LANGUAGES.map((item) => {
                    const active = item.code === language
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLanguage(item.code)}
                        className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${active
                            ? 'border-emerald-600 bg-mint-50 text-forest-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                {isAuthenticated && user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-forest-900 hover:bg-mint-50"
                    >
                      <User className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>{copy.common.account}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout()
                        setMobileOpen(false)
                        navigate('/')
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-950 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.common.logout}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-forest-900 hover:bg-mint-50"
                    >
                      {copy.nav.login}
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      {copy.nav.register}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
