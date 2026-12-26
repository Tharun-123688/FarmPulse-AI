import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react'
import heroImage from '../../assets/hero-agriculture.jpg'
import { useLanguage } from '../../context/LanguageContext'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

export function HeroSection() {
  const { copy } = useLanguage()

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-mint-50 via-white to-white pt-12 pb-18 sm:pt-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#16a34a14_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <Badge variant="mint" className="mb-5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-forest-900 sm:text-5xl lg:text-6xl lg:leading-[1.12]">
              {copy.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {copy.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                onClick={() => scrollToSection('features')}
                variant="primary"
                size="lg"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                onClick={() => scrollToSection('how-it-works')}
                variant="secondary"
                size="lg"
              >
                <PlayCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-700">
              {copy.hero.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right visual column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-emerald-200/80 bg-white p-2.5 shadow-xl shadow-emerald-950/10">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={heroImage}
                  alt={copy.hero.heroImageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mint-50 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {copy.hero.visualCaptionEyebrow}
                  </p>
                  <p className="text-sm font-semibold text-forest-900">
                    {copy.hero.visualCaptionTitle}
                  </p>
                </div>
                <Button to="/crop-planner" variant="forest" size="sm">
                  {copy.hero.visualCaptionCta}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
