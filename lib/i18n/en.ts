export const en = {
  meta: {
    title: "Osvaldo Valentin | Fullstack Engineer",
    description:
      "Osvaldo Valentin Garcia, Fullstack Engineer in Monterrey, MX with 5+ years building fast, scalable web and mobile products with React, TypeScript, Next.js, Vue, Nuxt and React Native.",
    ogLocale: "en_US",
  },
  nav: {
    links: { experience: "Experience", stack: "Stack", work: "Work", connect: "Connect" },
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    resume: "Resume",
    switchLanguage: "Ver en español",
  },
  hero: {
    available: "Available for work",
    titleTop: "Architecting",
    titleAccent: "the Fullstack.",
    intro:
      "Focused on building performant, scalable systems with clean architecture. From pixel-perfect interfaces to resilient APIs.",
    viewWork: "View Work",
    getInTouch: "Get in Touch",
  },
  experience: {
    eyebrow: "Career",
    title: "Experience",
    tagLabels: {} as Record<string, string>,
    items: [
      {
        period: "Sep 2026 – Present",
        role: "Software Engineer",
        description:
          "Develop features for the web check-in platform of a Latin American airline, a high-traffic, customer-facing product. Deliver user stories end to end in a 3-developer Scrum squad within a large multi-team program, from pixel-perfect UI to state management and business logic. Implement and validate components against WCAG guidelines, integrate AI-assisted development (Claude and internal tooling) into the daily workflow, and support QA with AI-assisted test automation in Azure DevOps Test Plans.",
      },
      {
        period: "Feb 2025 – Sep 2026",
        role: "Senior Front-End Developer",
        description:
          "Led the architectural definition for the company's largest system using Vue.js, TypeScript, and Nuxt.js, reducing system load time from 5 seconds to under 500ms. Championed Docker adoption for 50% faster environment setup and led Unit/E2E testing strategies, cutting critical production bugs by 45%. Built a full-stack reporting solution (NestJS/pdfmake) that reduced report generation time by 67%. Developed a vehicle inspection app with Expo/React Native that decreased inspection time by 30% and improved deployment speed via Expo OTA updates and Sentry integration.",
      },
      {
        period: "Jun 2022 – Feb 2025",
        role: "Front-End Developer",
        description:
          "Designed and delivered a React Native MVP (camera, Bluetooth, mapping) within a 2-month deadline, reducing operator task completion time by 25% and serving 150+ active users. Developed multiple web applications with React, Next.js, and Google Maps using MUI. Established visual consistency with a CSS-variable design system and defined a GitHub Workflow strategy that reduced merge conflicts by over 80%.",
      },
      {
        period: "Feb 2020 – Jun 2022",
        role: "Javascript Developer",
        description:
          "Advanced from Trainee to Developer within 6 months, mastering front-end development with vanilla HTML, CSS, and JavaScript. Designed a library of 12 reusable vanilla JS components that increased feature development efficiency by an estimated 25% across 4 projects.",
      },
    ],
  },
  stack: {
    eyebrow: "Technologies",
    title: "The Stack",
    intro: "Tools and technologies I use to build reliable, scalable systems.",
    categories: ["Frontend", "Backend", "Tools & DevOps"],
  },
  projects: {
    eyebrow: "Selected Work",
    title: "Projects",
    intro: "A selection of engineering projects focused on performance, reliability, and developer experience.",
    appliedAcross: "Applied across all of these:",
    process: ["CI/CD with GitHub Actions", "Automated testing", "AI and agents in the dev workflow"],
    linkLabels: { site: "Site", app: "App" },
    items: [
      {
        title: "JobTracker",
        badge: "The biggest project so far",
        description:
          "Job search app that combines web scraping with artificial intelligence. A Python/FastAPI scraper (Jobspy) collects job listings, and an AI engine (Gemini) scores how well each listing fits the user's profile. Supports multiple search profiles per user, each with its own scoring.",
        unavailableNote: "No demo or public repository yet",
      },
      {
        title: "Password Manager",
        description:
          "Zero-knowledge password manager: the vault is encrypted in the browser with AES-GCM (Web Crypto) before it ever reaches the server. Includes a password generator, breach checks against Have I Been Pwned, OAuth sign-in, feature flags per environment and English/Spanish UI.",
      },
      {
        title: "Regio Ahorro",
        description:
          "Personal finance PWA that organizes money by pay cycle: splits each paycheck into fixed expenses, debts, savings goals and free money, and tells you how much you can spend today. Works offline, supports shared expenses, and ships an MCP server so Claude can log expenses by voice.",
      },
      {
        title: "Quoting Tool for Small Businesses",
        description:
          "Tool for recording products and services and generating professional, print-ready quotes, built for small businesses.",
        unavailableNote: "No demo or repository yet",
      },
    ] as { title: string; badge?: string; description: string; unavailableNote?: string }[],
  },
  footer: {
    eyebrow: "Connect",
    title: "Let's build something.",
    intro: "Open to interesting projects, collaborations, and engineering conversations.",
  },
}

export type Dictionary = typeof en
