import {
  DrizzleORMDark,
  DrizzleORMLight,
  FastAPI,
  Gemini,
  GitHubDark,
  GitHubLight,
  JWT,
  NestJS,
  Neon,
  Nuxt,
  PnpmDark,
  PnpmLight,
  Python,
  Supabase,
  TypeORM,
  BetterAuthDark,
  BetterAuthLight,
  Hono,
  ModelContextProtocolDark,
  ModelContextProtocolLight,
  ReactDark,
  ReactLight,
  TailwindCSS,
  TanStackDark,
  TanStackLight,
  TurborepoDark,
  TurborepoLight,
  Vite,
  Vitest,
  Vue,
  Vuetify,
} from "@ridemountainpig/svgl-react"
import {
  Bot,
  Calculator,
  ExternalLink,
  FlaskConical,
  Github,
  KeyRound,
  Layers,
  PiggyBank,
  Sparkles,
  Workflow,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ThemeIcon, type ThemeAwareIcon } from "@/components/theme-icon"
import type { Dictionary } from "@/lib/i18n"

type ProjectTag = {
  name: string
  icon?: ThemeAwareIcon
}

type ProjectLink = {
  label: "site" | "app"
  href: string
  icon: LucideIcon
}

type Project = {
  techBadges: ProjectTag[]
  links: ProjectLink[]
  demoCredentials?: string
  icon: LucideIcon
  span: "default" | "wide"
}


// Labels come from dict.projects.process, in this order.
const processIcons: ThemeAwareIcon[] = [{ dark: GitHubDark, light: GitHubLight }, FlaskConical, Bot]

const projects: Project[] = [
  {
    techBadges: [
      { name: "pnpm Workspaces", icon: { dark: PnpmDark, light: PnpmLight } },
      { name: "NestJS", icon: NestJS },
      { name: "TypeORM", icon: TypeORM },
      { name: "Neon (Postgres)", icon: Neon },
      { name: "Python", icon: Python },
      { name: "FastAPI", icon: FastAPI },
      { name: "Nuxt 4", icon: Nuxt },
      { name: "JWT / Passport", icon: JWT },
      { name: "Gemini", icon: Gemini },
    ],
    links: [],
    icon: Layers,
    span: "wide",
  },
  {
    techBadges: [
      { name: "React 19", icon: { dark: ReactDark, light: ReactLight } },
      { name: "Vite", icon: Vite },
      { name: "TanStack Router", icon: { dark: TanStackDark, light: TanStackLight } },
      { name: "Tailwind CSS", icon: TailwindCSS },
      { name: "Hono", icon: Hono },
      { name: "Supabase", icon: Supabase },
      { name: "Vitest", icon: Vitest },
    ],
    links: [
      { label: "site", href: "https://password-manager-home.vercel.app/", icon: ExternalLink },
      { label: "app", href: "https://password-manager-valen.vercel.app/", icon: ExternalLink },
    ],
    icon: KeyRound,
    span: "default",
  },
  {
    techBadges: [
      { name: "Vue 3", icon: Vue },
      { name: "Vuetify", icon: Vuetify },
      { name: "Hono", icon: Hono },
      { name: "Better Auth", icon: { dark: BetterAuthDark, light: BetterAuthLight } },
      { name: "Drizzle", icon: { dark: DrizzleORMDark, light: DrizzleORMLight } },
      { name: "Neon", icon: Neon },
      { name: "Turborepo", icon: { dark: TurborepoDark, light: TurborepoLight } },
      { name: "MCP", icon: { dark: ModelContextProtocolDark, light: ModelContextProtocolLight } },
      { name: "PWA" },
    ],
    links: [
      { label: "site", href: "https://regio-ahorro.vercel.app/", icon: ExternalLink },
    ],
    icon: PiggyBank,
    span: "default",
  },
  {
    techBadges: [
      { name: "Nuxt 3", icon: Nuxt },
      { name: "Drizzle", icon: { dark: DrizzleORMDark, light: DrizzleORMLight } },
      { name: "Supabase", icon: Supabase },
      { name: "Neon", icon: Neon },
    ],
    links: [],
    icon: Calculator,
    span: "wide",
  },
]

export function Projects({ dict }: { dict: Dictionary["projects"] }) {
  return (
    <section id="work" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            {dict.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {dict.title}
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            {dict.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Workflow className="h-3.5 w-3.5" />
              {dict.appliedAcross}
            </span>
            {processIcons.map((icon, i) => {
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
                >
                  <ThemeIcon icon={icon} className="h-3 w-3 shrink-0" />
                  {dict.process[i]}
                </span>
              )
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => { const t = dict.items[index]; return (
            <ScrollReveal
              key={t.title}
              index={index}
              className={project.span === "wide" ? "md:col-span-2" : ""}
            >
            <div className="group hover-glow relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color] duration-300 ease-out hover:border-primary/30">
              <div className="flex flex-1 flex-col justify-between p-6">
                {/* Header */}
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                      <project.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t.title}
                    </h3>
                    {t.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium text-primary">
                        <Sparkles className="h-3 w-3" />
                        {t.badge}
                      </span>
                    )}
                  </div>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {t.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techBadges.map((tag) => {
                      return (
                        <span
                          key={tag.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tag.icon && <ThemeIcon icon={tag.icon} className="h-3 w-3 shrink-0" />}
                          {tag.name}
                        </span>
                      )
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-[border-color,background-color,color,transform] duration-150 ease-out hover:border-primary/30 hover:bg-border hover:text-primary active:scale-[0.97]"
                      >
                        <link.icon className="h-3.5 w-3.5" />
                        {dict.linkLabels[link.label]}
                      </a>
                    ))}
                    {project.demoCredentials && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <KeyRound className="h-3.5 w-3.5 shrink-0 text-primary" />
                        {project.demoCredentials}
                      </span>
                    )}
                    {t.unavailableNote && (
                      <span className="font-mono text-xs italic text-muted-foreground">
                        {t.unavailableNote}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            </ScrollReveal>
          )})}
        </div>
      </div>
    </section>
  )
}
