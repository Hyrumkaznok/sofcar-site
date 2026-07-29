import type { ReactNode } from "react"
import { useReveal } from "@/hooks/useReveal"

export function SectionHeading({
  eyebrow,
  title,
  description,
  accent = "sof-green",
  tone = "ink",
}: {
  eyebrow: string
  title: ReactNode
  description: string
  accent?: "sof-green" | "sof-blue"
  tone?: "ink" | "paper"
}) {
  const ref = useReveal<HTMLDivElement>()
  const mutedClass = tone === "paper" ? "text-ink/60" : "text-paper/55"
  const accentClass = accent === "sof-blue" ? "bg-sof-blue" : "bg-sof-green"

  return (
    <div
      ref={ref}
      data-reveal
      className="mb-16 grid grid-cols-1 gap-6 md:mb-24 md:grid-cols-12 md:gap-8"
    >
      <div className="md:col-span-7">
        <div className="mb-5 flex items-center gap-3">
          <span className={`h-2.5 w-2.5 ${accentClass}`} />
          <span className="text-xs font-semibold tracking-[0.2em] uppercase">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-tight">
          {title}
        </h2>
      </div>
      <div className="md:col-span-4 md:col-start-9 md:self-end">
        <p className={`text-base leading-relaxed ${mutedClass}`}>{description}</p>
      </div>
    </div>
  )
}
