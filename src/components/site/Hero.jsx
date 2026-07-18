import { useEffect, useRef } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Reveal from "@/components/site/Reveal"

// Freely-licensed (Pexels) — technician working on an outdoor condenser
// with gauges. Daytime shot; the dark gradient overlays pull it toward the
// original's night mood. Swap for a real CLS photo when available.
const HERO_IMAGE =
  "https://images.pexels.com/photos/6471913/pexels-photo-6471913.jpeg?auto=compress&cs=tinysrgb&w=1920"

export default function Hero() {
  const imgRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (!imgRef.current) return
      const offset = window.scrollY * 0.25
      imgRef.current.style.transform = `translateY(${offset}px) scale(1.1)`
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
      {/* Background photo + parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={HERO_IMAGE}
          alt="HVAC technician servicing an outdoor condenser unit at night"
          className="w-full h-full object-cover will-change-transform"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />

      {/* Content */}
      <div className="relative z-10 h-full container flex flex-col justify-end pb-24 sm:pb-32">
        <Reveal>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-cls-red" />
            <span className="text-xs font-display font-semibold tracking-[0.3em] text-cls-red">
              24/7 ONLINE BOOKING
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-display font-bold leading-[0.85] tracking-tight text-[18vw] sm:text-[13vw] lg:text-[10vw]">
            <span className="block text-snow">CLS</span>
            <span className="block text-cls-red">SERVICES</span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="text-snow/70 text-base sm:text-lg max-w-xl">
            Comfort. Performance. Dependable.{" "}
            <span className="text-snow font-semibold">That&rsquo;s CLS.</span>
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button asChild size="lg">
              <a href="#booking" className="inline-flex items-center gap-2">
                BOOK A SERVICE CALL
                <span aria-hidden>→</span>
              </a>
            </Button>
            <a
              href="tel:+16828038346"
              className="flex items-center gap-2 text-snow/80 hover:text-cls-red transition-colors"
            >
              <Phone className="w-4 h-4 text-cls-red" />
              <span className="font-display tracking-wide">
                (682) 803-8346
              </span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 right-8 z-10 hidden sm:flex flex-col items-center gap-2 animate-float">
        <span className="text-[10px] font-display tracking-[0.3em] text-snow/40 [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-cls-red to-transparent" />
      </div>
    </section>
  )
}
