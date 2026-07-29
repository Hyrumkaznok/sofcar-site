import { useEffect, useRef } from "react"

type TiltOptions = {
  tilt?: number
  lift?: number
}

/** Attaches a 3D tilt-on-hover interaction to the returned ref. */
export function useTilt<T extends HTMLElement>({ tilt = 8, lift = 8 }: TiltOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0

    const onMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        el.style.transform = `perspective(1000px) rotateX(${y * -tilt}deg) rotateY(${x * tilt}deg) translateY(-${lift}px) translateZ(6px)`
      })
    }

    const onMouseLeave = () => {
      cancelAnimationFrame(raf)
      el.style.transform = ""
    }

    el.addEventListener("mousemove", onMouseMove)
    el.addEventListener("mouseleave", onMouseLeave)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("mousemove", onMouseMove)
      el.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [tilt, lift])

  return ref
}
