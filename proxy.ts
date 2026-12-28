import { NextResponse, type NextRequest } from "next/server"
import { defaultLocale, hasLocale } from "@/lib/i18n"

// Accept-Language lists languages in preference order; take the first we support.
// ponytail: ignores q-weights, browsers already send them sorted.
function preferredLocale(header: string | null) {
  for (const part of (header ?? "").split(",")) {
    const lang = part.split(";")[0].trim().slice(0, 2).toLowerCase()
    if (hasLocale(lang)) return lang
  }
  return defaultLocale
}

// Only "/" needs a language decision; /en and /es are served straight from the CDN.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = `/${preferredLocale(request.headers.get("accept-language"))}`
  return NextResponse.redirect(url)
}

export const config = { matcher: "/" }
