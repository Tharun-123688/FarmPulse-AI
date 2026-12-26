import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { useLanguage } from '../../context/LanguageContext'

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()
  const { copy } = useLanguage()

  const goToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return
    }
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const getModuleRoute = (slug) => {
    if (slug === 'ai-crop-doctor') return '/crop-doctor'
    if (slug === 'smart-crop-planner') return '/crop-planner'
    if (slug === 'multilingual-ai-assistant') return '/farmer-assistant'
    return `/features/${slug}`
  }

  return (
    <footer
      id="contact"
      className="border-t border-emerald-900/20 bg-forest-950 text-emerald-100/90"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact column */}
          <div className="space-y-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-emerald-100/75">
              {copy.footer.tagline}
            </p>
            <div className="space-y-2 pt-1 text-sm text-emerald-100/80">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>{copy.footer.contactEmail}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>{copy.footer.contactRegion}</span>
              </p>
            </div>
          </div>

          {/* Navigation sections */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {copy.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('home')}
                  className="text-emerald-100/75 transition-colors hover:text-white cursor-pointer"
                >
                  {copy.footer.navLinks.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('features')}
                  className="text-emerald-100/75 transition-colors hover:text-white cursor-pointer"
                >
                  {copy.footer.navLinks.features}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('how-it-works')}
                  className="text-emerald-100/75 transition-colors hover:text-white cursor-pointer"
                >
                  {copy.footer.navLinks.howItWorks}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="text-emerald-100/75 transition-colors hover:text-white cursor-pointer"
                >
                  {copy.footer.navLinks.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('faq')}
                  className="text-emerald-100/75 transition-colors hover:text-white cursor-pointer"
                >
                  {copy.footer.navLinks.faq}
                </button>
              </li>
            </ul>
          </div>

          {/* Feature modules */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {copy.footer.modulesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {copy.features.items.map((feature) => (
                <li key={feature.slug}>
                  <Link
                    to={getModuleRoute(feature.slug)}
                    className="inline-flex items-center gap-1 text-emerald-100/75 transition-colors hover:text-white"
                  >
                    <span>{feature.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Audiences & Account */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {copy.footer.getStartedHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/register?role=farmer"
                  className="inline-flex items-center gap-1 text-emerald-100/75 transition-colors hover:text-white"
                >
                  <span>{copy.footer.audienceLinks.farmers}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to="/register?role=student"
                  className="inline-flex items-center gap-1 text-emerald-100/75 transition-colors hover:text-white"
                >
                  <span>{copy.footer.audienceLinks.students}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to="/register?role=company"
                  className="inline-flex items-center gap-1 text-emerald-100/75 transition-colors hover:text-white"
                >
                  <span>{copy.footer.audienceLinks.companies}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-emerald-300 transition-colors hover:text-white"
                >
                  {copy.footer.audienceLinks.login}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-emerald-900/60 pt-8 text-xs text-emerald-100/65 sm:flex-row sm:items-center">
          <p>{copy.footer.copyright.replace('{year}', String(new Date().getFullYear()))}</p>
          <p>{copy.footer.note}</p>
        </div>
      </div>
    </footer>
  )
}
