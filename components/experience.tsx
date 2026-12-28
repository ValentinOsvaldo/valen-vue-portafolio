"use client"

import { useEffect, useRef, useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ThemeIcon, type ThemeAwareIcon } from "@/components/theme-icon"
import type { Dictionary } from "@/lib/i18n"
import {
  ClaudeAI,
  CSS,
  Docker,
  Expo,
  Git,
  GoogleMaps,
  HTML5,
  JavaScript,
  MaterialUI,
  NestJS,
  Nextjs,
  ReactDark,
  ReactLight,
  Redux,
  TurborepoDark,
  TurborepoLight,
  TypeScript,
  VercelDark,
  VercelLight,
  Vue,
  Nuxt,
} from "@ridemountainpig/svgl-react"
import { Briefcase, Code, Rocket } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type ExperienceTag = {
  name: string
  icon?: ThemeAwareIcon
}

type ExperienceItem = {
  company: string
  tags: ExperienceTag[]
  icon: LucideIcon
}

const experiences: ExperienceItem[] = [
  {
    company: "EPAM Systems",
    icon: Rocket,
    tags: [
      { name: "React", icon: { dark: ReactDark, light: ReactLight } },
      { name: "TypeScript", icon: TypeScript },
      { name: "Redux", icon: Redux },
      { name: "Accessibility (WCAG)" },
      { name: "Azure DevOps" },
      { name: "Claude", icon: ClaudeAI },
    ],
  },
  {
    company: "AETO",
    icon: Rocket,
    tags: [
      { name: "Vue.js", icon: Vue },
      { name: "Nuxt.js", icon: Nuxt },
      { name: "TypeScript", icon: TypeScript },
      { name: "NestJS", icon: NestJS },
      { name: "React Native", icon: { dark: ReactDark, light: ReactLight } },
      { name: "Expo", icon: Expo },
      { name: "Docker", icon: Docker },
      { name: "Turborepo", icon: { dark: TurborepoDark, light: TurborepoLight } },
    ],
  },
  {
    company: "AETO",
    icon: Code,
    tags: [
      { name: "React", icon: { dark: ReactDark, light: ReactLight } },
      { name: "Next.js", icon: Nextjs },
      { name: "React Native", icon: { dark: ReactDark, light: ReactLight } },
      { name: "Google Maps", icon: GoogleMaps },
      { name: "MUI", icon: MaterialUI },
      { name: "Git", icon: Git },
      { name: "Vercel", icon: { dark: VercelDark, light: VercelLight } },
    ],
  },
  {
    company: "AETO",
    icon: Briefcase,
    tags: [
      { name: "JavaScript", icon: JavaScript },
      { name: "HTML", icon: HTML5 },
      { name: "CSS", icon: CSS },
    ],
  },
]

export function Experience({ dict }: { dict: Dictionary["experience"] }) {
  const lineRef = useRef<HTMLDivElement>(null)
  const [lineVisible, setLineVisible] = useState(false)

  useEffect(() => {
    const el = lineRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            {dict.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {dict.title}
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            ref={lineRef}
            className={`absolute left-[7px] top-2 bottom-2 w-px bg-border transition-[clip-path] duration-700 ease-emphasized-in-out motion-reduce:duration-150 md:left-[7px] ${
              lineVisible ? "[clip-path:inset(0_0_0%_0)]" : "[clip-path:inset(0_0_100%_0)]"
            }`}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => { const t = dict.items[i]; return (
              <ScrollReveal key={i} index={i} className="relative flex gap-6 pl-8 md:pl-8">
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {t.role}
                      </h3>
                    </div>
                    <span className="font-mono text-sm text-primary">
                      {exp.company}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {t.period}
                  </span>
                  {t.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {t.description}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => {
                      return (
                        <span
                          key={tag.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tag.icon && <ThemeIcon icon={tag.icon} className="h-3 w-3 shrink-0" />}
                          {dict.tagLabels[tag.name] ?? tag.name}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </ScrollReveal>
            )})}
          </div>
        </div>
      </div>
    </section>
  )
}
