import { Snowflake, Flame, Wrench } from "lucide-react"
import Reveal from "@/components/site/Reveal"

const SERVICES = [
  {
    key: "cooling",
    label: "COOLING",
    cta: "BOOK COOLING",
    Icon: Snowflake,
    iconClass: "text-sky-400",
    ring: "group-hover:ring-sky-400/40",
    labelClass: "text-sky-400",
    copy: "AC repair, replacement, and precision tune-ups engineered to keep your home arctic when Texas turns brutal.",
    bullets: ["CONDENSER REPAIR", "SYSTEM REPLACEMENT", "REFRIGERANT SERVICE"],
    // Pexels (free commercial use): refrigerant manifold gauge, cool blue tones
    image: "https://images.pexels.com/photos/6471912/pexels-photo-6471912.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    key: "heating",
    label: "HEATING",
    cta: "BOOK HEATING",
    Icon: Flame,
    iconClass: "text-cls-red",
    ring: "group-hover:ring-cls-red/40",
    labelClass: "text-cls-red",
    copy: "Furnace diagnostics, heat pumps, and emergency heat restoration built for deep-winter reliability.",
    bullets: ["FURNACE REPAIR", "HEAT PUMP SERVICE", "EMERGENCY HEAT"],
    // Pexels (free commercial use): gas burner flame close-up
    image: "https://images.pexels.com/photos/6126281/pexels-photo-6126281.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    key: "service",
    label: "SERVICE",
    cta: "BOOK SERVICE",
    Icon: Wrench,
    iconClass: "text-snow",
    ring: "group-hover:ring-white/30",
    labelClass: "text-snow",
    copy: "Preventative maintenance plans and full-system diagnostics from licensed, insured technicians.",
    bullets: ["MAINTENANCE PLANS", "FULL DIAGNOSTICS", "TUNE-UPS"],
    // Pexels (free commercial use): technician close-up with tools
    image: "https://images.pexels.com/photos/6471914/pexels-photo-6471914.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="container">
        <Reveal>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight max-w-3xl">
            FULL-SYSTEM <span className="text-cls-red">COMFORT</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 max-w-xl text-snow/60 text-base sm:text-lg">
            From mid-summer meltdowns to winter furnace failures, CLS
            delivers dependable HVAC service across Azle and the surrounding
            region.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SERVICES.map(
            ({ key, label, cta, Icon, iconClass, labelClass, ring, image, copy, bullets }, i) => (
              <Reveal key={key} delay={i * 100}>
                <div
                  className={`group relative flex flex-col overflow-hidden rounded-sm ring-1 ring-white/10 transition-all duration-500 ${ring}`}
                >
                  {/* Photo */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={image}
                      alt={`${label} HVAC service`}
                      className="absolute inset-0 w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                    <Icon
                      className={`absolute top-5 right-5 w-6 h-6 ${iconClass}`}
                      strokeWidth={1.75}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col bg-black/30 p-6">
                    <h3
                      className={`font-display font-bold text-2xl tracking-wide mb-3 ${labelClass}`}
                    >
                      {label}
                    </h3>
                    <p className="text-sm text-snow/60 leading-relaxed mb-5">{copy}</p>
                    <ul className="space-y-1.5 mb-6">
                      {bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2 text-xs font-display tracking-[0.15em] text-snow/50"
                        >
                          <span className="w-3 h-px bg-snow/30" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#booking"
                      className={`mt-auto inline-flex items-center gap-1 text-xs font-display font-semibold tracking-[0.15em] hover:underline ${labelClass}`}
                    >
                      {cta}
                      <span aria-hidden>↗</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  )
}
