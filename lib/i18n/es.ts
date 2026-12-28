import type { Dictionary } from "./en"

export const es: Dictionary = {
  meta: {
    title: "Osvaldo Valentin | Ingeniero Fullstack",
    description:
      "Osvaldo Valentin Garcia, Ingeniero Fullstack en Monterrey, MX con más de 5 años construyendo productos web y móviles rápidos y escalables con React, TypeScript, Next.js, Vue, Nuxt y React Native.",
    ogLocale: "es_MX",
  },
  nav: {
    links: { experience: "Experiencia", stack: "Stack", work: "Proyectos", connect: "Contacto" },
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    resume: "CV",
    switchLanguage: "View in English",
  },
  hero: {
    available: "Disponible para trabajar",
    titleTop: "Construyendo",
    titleAccent: "el Fullstack.",
    intro:
      "Enfocado en construir sistemas escalables y de alto rendimiento con arquitectura limpia. Desde interfaces pixel-perfect hasta APIs resilientes.",
    viewWork: "Ver proyectos",
    getInTouch: "Contáctame",
  },
  experience: {
    eyebrow: "Trayectoria",
    title: "Experiencia",
    tagLabels: { "Accessibility (WCAG)": "Accesibilidad (WCAG)" },
    items: [
      {
        period: "Sep 2026 – Actual",
        role: "Ingeniero de Software",
        description:
          "Desarrollo funcionalidades para la plataforma de check-in web de una aerolínea latinoamericana, un producto de alto tráfico de cara al cliente. Entrego historias de usuario de principio a fin en un squad Scrum de 3 desarrolladores dentro de un programa grande con múltiples equipos, desde UI pixel-perfect hasta manejo de estado y lógica de negocio. Implemento y valido componentes conforme a las pautas WCAG, integro el desarrollo asistido por IA (Claude y herramientas internas) en el flujo diario y apoyo a QA con automatización de pruebas asistida por IA en Azure DevOps Test Plans.",
      },
      {
        period: "Feb 2025 – Sep 2026",
        role: "Desarrollador Front-End Senior",
        description:
          "Lideré la definición arquitectónica del sistema más grande de la empresa con Vue.js, TypeScript y Nuxt.js, reduciendo el tiempo de carga de 5 segundos a menos de 500 ms. Impulsé la adopción de Docker para configurar entornos un 50% más rápido y lideré las estrategias de pruebas unitarias y E2E, reduciendo en 45% los bugs críticos en producción. Construí una solución full-stack de reportes (NestJS/pdfmake) que redujo en 67% el tiempo de generación de reportes. Desarrollé una app de inspección vehicular con Expo/React Native que disminuyó el tiempo de inspección en 30% y aceleró los despliegues con actualizaciones OTA de Expo e integración con Sentry.",
      },
      {
        period: "Jun 2022 – Feb 2025",
        role: "Desarrollador Front-End",
        description:
          "Diseñé y entregué un MVP en React Native (cámara, Bluetooth, mapas) en un plazo de 2 meses, reduciendo en 25% el tiempo de las tareas de los operadores y dando servicio a más de 150 usuarios activos. Desarrollé múltiples aplicaciones web con React, Next.js y Google Maps usando MUI. Establecí consistencia visual con un design system basado en variables CSS y definí una estrategia de GitHub Workflow que redujo los conflictos de merge en más de 80%.",
      },
      {
        period: "Feb 2020 – Jun 2022",
        role: "Desarrollador JavaScript",
        description:
          "Pasé de Trainee a Desarrollador en 6 meses, dominando el desarrollo front-end con HTML, CSS y JavaScript vanilla. Diseñé una librería de 12 componentes reutilizables en JS vanilla que aumentó la eficiencia en el desarrollo de funcionalidades en un estimado de 25% en 4 proyectos.",
      },
    ],
  },
  stack: {
    eyebrow: "Tecnologías",
    title: "El Stack",
    intro: "Herramientas y tecnologías que uso para construir sistemas confiables y escalables.",
    categories: ["Frontend", "Backend", "Herramientas y DevOps"],
  },
  projects: {
    eyebrow: "Trabajo seleccionado",
    title: "Proyectos",
    intro: "Una selección de proyectos de ingeniería enfocados en rendimiento, confiabilidad y experiencia de desarrollo.",
    appliedAcross: "Aplicado en todos ellos:",
    process: ["CI/CD con GitHub Actions", "Pruebas automatizadas", "IA y agentes en el flujo de desarrollo"],
    linkLabels: { site: "Sitio", app: "App" },
    items: [
      {
        title: "JobTracker",
        badge: "El proyecto más grande hasta ahora",
        description:
          "App de búsqueda de empleo que combina web scraping con inteligencia artificial. Un scraper en Python/FastAPI (Jobspy) recolecta vacantes y un motor de IA (Gemini) evalúa qué tan bien encaja cada una con el perfil del usuario. Soporta múltiples perfiles de búsqueda por usuario, cada uno con su propia evaluación.",
        unavailableNote: "Aún sin demo ni repositorio público",
      },
      {
        title: "Gestor de contraseñas",
        description:
          "Gestor de contraseñas zero-knowledge: la bóveda se cifra en el navegador con AES-GCM (Web Crypto) antes de llegar al servidor. Incluye generador de contraseñas, verificación de filtraciones con Have I Been Pwned, inicio de sesión con OAuth, feature flags por entorno e interfaz en inglés y español.",
      },
      {
        title: "Regio Ahorro",
        description:
          "PWA de finanzas personales que organiza el dinero por ciclo de pago: divide cada pago en gastos fijos, deudas, metas de ahorro y dinero libre, y te dice cuánto puedes gastar hoy. Funciona sin conexión, soporta gastos compartidos e incluye un servidor MCP para que Claude registre gastos por voz.",
      },
      {
        title: "Cotizador para pequeños negocios",
        description:
          "Herramienta para registrar productos y servicios y generar cotizaciones profesionales listas para imprimir, pensada para pequeños negocios.",
        unavailableNote: "Aún sin demo ni repositorio",
      },
    ],
  },
  footer: {
    eyebrow: "Contacto",
    title: "Construyamos algo.",
    intro: "Abierto a proyectos interesantes, colaboraciones y conversaciones de ingeniería.",
  },
}
