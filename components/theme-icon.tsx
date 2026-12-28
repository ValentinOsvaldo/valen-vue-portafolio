import type { ElementType } from "react"

/** An icon component, or a light/dark pair of them. */
export type ThemeAwareIcon = ElementType | { dark: ElementType; light: ElementType }

/** Renders the right icon for the theme with CSS, so no client JS or
 * post-hydration swap is needed. */
export function ThemeIcon({ icon, className = "" }: { icon: ThemeAwareIcon; className?: string }) {
  if (typeof icon === "object" && "dark" in icon) {
    const { dark: Dark, light: Light } = icon
    return (
      <>
        <Light className={`${className} dark:hidden`} />
        <Dark className={`${className} hidden dark:block`} />
      </>
    )
  }
  const Icon = icon
  return <Icon className={className} />
}
