import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Reveal from "@/components/site/Reveal"

// PLACEHOLDER quotes — swap in real reviews when available. First entry
// matches the real quote visible in the Base44 preview; the rest follow
// its category/city byline pattern.
const TESTIMONIALS = [
  {
    quote:
      "CLS saved us during the July heatwave. Booked online at midnight, technician was on the roof by 9am. Honest, fast, and ice cold by noon.",
    name: "Marcus B.",
    detail: "Residential Cooling · Azle, TX",
  },
  {
    quote:
      "Booked online at 11pm during a furnace scare and got a call back before I finished my coffee the next morning. That kind of response is rare.",
    name: "Devon P.",
    detail: "Heating · Springtown, TX",
  },
  {
    quote:
      "Clean install, clear pricing, no upsell pressure. They explained exactly what the system needed and left the job site spotless.",
    name: "Ray T.",
    detail: "Commercial HVAC · Weatherford, TX",
  },
]

const AUTO_ADVANCE_MS = 5500

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (paused) return
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timerRef.current)
  }, [paused])

  const goTo = (next) => {
    setIndex(((next % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <section id="reviews" className="relative py-28 sm:py-36 bg-black/20">
      <div className="container">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-cls-red" />
            <span className="text-xs font-display font-semibold tracking-[0.3em] text-cls-red">
              CLIENT VOICES
            </span>
            <span className="w-10 h-px bg-cls-red" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-center">
            TRUSTED BY <span className="text-cls-red">NEIGHBORS</span>
          </h2>
        </Reveal>

        <div
          className="relative mt-14 max-w-3xl mx-auto text-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="w-full shrink-0 px-1">
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-cls-red"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                  <p className="font-display text-2xl sm:text-3xl leading-snug text-snow">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6">
                    <p className="text-sm font-display tracking-[0.1em] text-snow">
                      {t.name}
                    </p>
                    <p className="text-xs text-snow/40 tracking-[0.15em] mt-1">
                      {t.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 flex items-center justify-center border border-white/15 text-snow/70 hover:border-cls-red hover:text-cls-red transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-cls-red" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="w-10 h-10 flex items-center justify-center border border-white/15 text-snow/70 hover:border-cls-red hover:text-cls-red transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
