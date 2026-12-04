"use client"

import Image from "next/image"
import { ArrowUpRight, Download, Github, Laptop } from "lucide-react"
import type { AppInfo } from "@/lib/apps"
import { useLanguage } from "@/contexts/language-context"

type AppCardProps = {
  app: AppInfo
  /** "full" for the /apps grid, "compact" for the home page teaser. */
  variant?: "full" | "compact"
  /** Heading level for the app name, so the page outline stays valid. */
  headingLevel?: "h2" | "h3" | "h4"
  priority?: boolean
}

const tagClass =
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-blue-700 ring-1 ring-inset ring-primary/20 dark:text-sky-300 dark:ring-primary/30"

/**
 * App showcase card. The app name is a link whose ::after covers the whole
 * card, so the card is one click target while GitHub / Download stay
 * separate, keyboard-reachable links above it.
 */
export function AppCard({ app, variant = "full", headingLevel = "h2", priority = false }: AppCardProps) {
  const { t, language } = useLanguage()
  const Heading = headingLevel
  const compact = variant === "compact"
  const host = app.website.replace(/^https?:\/\//, "")

  return (
    <article
      className={`group relative flex h-full flex-col rounded-3xl border border-gray-200/80 bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-primary/40 ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-7"
      }`}
    >
      <div className={`flex items-start ${compact ? "gap-4" : "gap-4 sm:gap-5"}`}>
        <Image
          src={app.icon}
          alt=""
          width={compact ? 64 : 112}
          height={compact ? 64 : 112}
          priority={priority}
          className={`flex-shrink-0 drop-shadow-[0_6px_12px_rgba(15,23,42,0.18)] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] ${
            compact ? "-m-1 h-16 w-16" : "-m-1.5 h-20 w-20 sm:h-28 sm:w-28"
          }`}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Heading
              translate="no"
              className={`font-bold tracking-tight text-gray-900 dark:text-white ${
                compact ? "text-lg" : "text-xl sm:text-2xl"
              }`}
            >
              <a
                href={app.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-offset-2 focus-visible:after:ring-offset-background-light dark:focus-visible:after:ring-offset-background-dark"
              >
                {app.name}
                <span className="sr-only"> — {t("apps.opensWebsite")}</span>
              </a>
            </Heading>
            {app.isNew && <span className={tagClass}>{t("apps.new")}</span>}
          </div>
          <p
            className={`mt-1 text-gray-600 dark:text-gray-300 ${
              compact ? "text-sm leading-snug line-clamp-3" : "text-base sm:text-lg leading-snug font-medium"
            }`}
          >
            {app.tagline[language]}
          </p>
          {compact && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400">
              <Laptop className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              <span>
                {app.requirements[language]} · {app.tags[0][language]}
              </span>
            </p>
          )}
        </div>
        <ArrowUpRight
          className="mt-1 hidden h-5 w-5 flex-shrink-0 text-gray-400 transition-colors duration-200 group-hover:text-primary sm:block"
          aria-hidden="true"
        />
      </div>

      {!compact && (
        <>
          <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{app.description[language]}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
              {app.requirements[language]}
            </span>
            {app.tags.map((tag) => (
              <span key={tag.en} className={tagClass}>
                {tag[language]}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-2 border-t border-gray-200/80 pt-4 dark:border-gray-800">
              {app.download && (
                <a
                  href={app.download}
                  className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b6fd6] px-4 text-sm font-semibold text-white shadow-sm shadow-primary/30 transition-colors duration-200 hover:bg-[#095fb8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t("apps.download")}
                  <span className="sr-only"> {app.name}</span>
                </a>
              )}
              <a
                href={app.github}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:text-sky-300 dark:focus-visible:ring-offset-gray-900"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t("apps.source")}
                <span className="sr-only"> {app.name}</span>
              </a>
              <span className="ml-auto hidden text-xs font-medium text-gray-500 dark:text-gray-400 sm:inline" aria-hidden="true">
                {host}
              </span>
            </div>
          </div>
        </>
      )}
    </article>
  )
}
