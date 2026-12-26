import { motion } from 'framer-motion'
import { TECHNOLOGY_PILLARS } from '../../data/landingContent'
import { FeatureIcon } from '../ui/FeatureIcon'
import { SectionHeader } from '../ui/SectionHeader'

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="relative overflow-hidden bg-forest-900 py-20 text-white sm:py-24"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology & Innovation"
          title="Engineered for clarity, scale, and regional inclusion"
          description="FarmPulse AI combines clean frontend engineering with a modular architecture ready for future AI and agronomic data integrations."
          dark
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TECHNOLOGY_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-2xl border border-emerald-700/60 bg-forest-950/60 p-7 backdrop-blur-xs transition-colors hover:border-emerald-400/60"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                  <FeatureIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-emerald-700 bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-200">
                  {pillar.badge}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/80">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

