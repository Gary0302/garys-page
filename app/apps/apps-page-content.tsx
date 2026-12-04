"use client"

import { ArrowUpRight, Github } from "lucide-react"
import { AppCard } from "@/components/app-card"
import { useLanguage } from "@/contexts/language-context"
import { apps } from "@/lib/apps"

export function AppsPageContent() {
  const { t, language } = useLanguage()

  const stats = [
    language === "zh" ? `${apps.length} 個 App` : `${apps.length} apps`,
    t("apps.statPlatform"),
    t("apps.statPrice"),
  ]

  return (
    <div className="relative">
      {/* backdrop decorations, matching the home page hero */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        aria-hidden="true"
      >
        <div className="absolute -top-56 left-1/2 -translate-x-1/2 w-[56rem] h-[56rem] rounded-full bg-primary/10 dark:bg-primary/15 blur-3xl opacity-60"></div>
        <div className="absolute inset-0 bg-grid-fade"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="pt-16 pb-12 sm:pt-24 sm:pb-16 text-center animate-fade-in-up" aria-labelledby="apps-title">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-blue-700 dark:text-sky-400 mb-4">
            {t("apps.eyebrow")}
          </p>
          <h1
            id="apps-title"
            className="text-4xl sm:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.05] text-balance"
          >
            {t("apps.title1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-400">{t("apps.title2")}</span>
          </h1>
          <p className="mt-5 mx-auto max-w-xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-balance">
            {t("apps.subtitle")}
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-gray-600 dark:text-gray-400">
            {stats.map((stat, i) => (
              <li key={stat} className="flex items-center gap-3">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-gray-400 dark:bg-gray-600" aria-hidden="true"></span>}
                {stat}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={t("apps.listLabel")} className="pb-12">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {apps.map((app, i) => (
              <li key={app.slug} className="animate-fade-in-up" style={{ animationDelay: `${100 + i * 80}ms` }}>
                <AppCard app={app} variant="full" headingLevel="h2" priority />
              </li>
            ))}
          </ul>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700 px-6 py-5 text-center sm:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("apps.feedback")}</p>
            <a
              href="https://github.com/Gary0302"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold text-blue-700 dark:text-sky-400 hover:bg-primary/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              {t("apps.moreOnGithub")}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
