import { ImageResponse } from "next/og"
import { locales } from "@/lib/i18n"

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export const alt = "Osvaldo Valentin, Fullstack Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const stack = ["React", "TypeScript", "Next.js", "Vue", "Nuxt", "React Native"]

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#09090b",
          backgroundImage:
            "linear-gradient(rgba(52,211,153,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "#f4f4f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#34d399" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#34d399" }} />
          AVAILABLE FOR WORK
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Osvaldo Valentin
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#34d399", marginTop: 8 }}>
            Fullstack Engineer
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 28, maxWidth: 900 }}>
            Performant, scalable web and mobile products. 5+ years with React, Vue and React Native.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stack.map((name) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #27272a",
                  background: "#18181b",
                  fontSize: 22,
                  color: "#d4d4d8",
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#71717a" }}>Monterrey, MX</div>
        </div>
      </div>
    ),
    size,
  )
}
