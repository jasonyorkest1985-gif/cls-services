import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Reveal
 * Wraps any block of content and fades/slides it into view the first time
 * it crosses into the viewport. Uses IntersectionObserver instead of a
 * scroll listener so it stays cheap on longer pages.
 *
 * Usage: <Reveal delay={100}><div>...</div></Reveal>
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.unobserve(node)
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        visible ? "opacity-100 translate-y-0" : "opacity-0",
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
      }}
    >
      {children}
    </div>
  )
}
