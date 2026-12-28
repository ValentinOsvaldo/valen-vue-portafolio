import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { TechStack } from "@/components/tech-stack"
import { Experience } from "@/components/experience"
import { Footer } from "@/components/footer"
import { SectionDivider } from "@/components/section-divider"
import { getDictionary, hasLocale } from "@/lib/i18n"

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <main className="min-h-screen">
      <Navigation lang={lang} dict={dict.nav} />
      <Hero dict={dict.hero} />
      <SectionDivider />
      <Experience dict={dict.experience} />
      <SectionDivider />
      <TechStack dict={dict.stack} />
      <SectionDivider />
      <Projects dict={dict.projects} />
      <SectionDivider />
      <Footer dict={dict.footer} />
    </main>
  )
}
