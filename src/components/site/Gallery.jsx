import { ArrowUpRight } from "lucide-react"
import Reveal from "@/components/site/Reveal"

// Images below are the original AI-generated shots hosted on Base44's CDN.
// They work today, but they live on Base44's servers under the old app —
// before final deploy, download each one into src/assets/ and import
// locally so the site doesn't depend on Base44 staying alive.
const PROJECTS = [
  {
    n: "01",
    title: "Lakeside Estate Cooling",
    tag: "Residential Cooling",
    year: "2024",
    location: "Azle, TX",
    blurb: "Full condenser overhaul and multi-zone climate control for a 6,200 sq ft lakefront residence.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/62253b271_generated_image.png",
    h: "h-[420px]",
  },
  {
    n: "02",
    title: "Commerce Tower Retrofit",
    tag: "Commercial HVAC",
    year: "2023",
    location: "Fort Worth, TX",
    blurb: "Rooftop condenser array replacement across a twelve-story commercial high-rise.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/08f9678de_generated_image.png",
    h: "h-[320px]",
  },
  {
    n: "03",
    title: "Smart Climate Living",
    tag: "Smart Controls",
    year: "2024",
    location: "Weatherford, TX",
    blurb: "Whole-home zoning paired with smart thermostat integration for effortless comfort.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/ba42dc628_generated_image.png",
    h: "h-[460px]",
  },
  {
    n: "04",
    title: "High-Efficiency Furnace",
    tag: "Heating",
    year: "2023",
    location: "Springtown, TX",
    blurb: "Dual-fuel furnace and heat pump installation with manufacturer rebates secured.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/4b4c280a9_generated_image.png",
    h: "h-[340px]",
  },
  {
    n: "05",
    title: "Loft Ductwork",
    tag: "Custom Ductwork",
    year: "2024",
    location: "Fort Worth, TX",
    blurb: "Exposed custom galvanized ductwork engineered for a 3,000 sq ft industrial loft.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/3ff780b91_generated_image.png",
    h: "h-[400px]",
  },
  {
    n: "06",
    title: "Bistro Ventilation",
    tag: "Commercial Ventilation",
    year: "2023",
    location: "Azle, TX",
    blurb: "Kitchen hood and full climate system for a high-volume full-service restaurant.",
    image: "https://media.base44.com/images/public/6a592937d3cfa342540fd8b4/a53c99f13_generated_image.png",
    h: "h-[360px]",
  },
]

export default function Gallery() {
  return (
    <section id="work" className="relative py-28 sm:py-36 bg-black/20">
      <div className="container">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-px bg-cls-red" />
            <span className="text-xs font-display font-semibold tracking-[0.3em] text-cls-red">
              PROJECT LEDGER
            </span>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight">
            THE WORK
          </h2>
        </Reveal>

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.n} delay={(i % 3) * 90} className="mb-6 break-inside-avoid">
              <div
                className={`group relative w-full ${p.h} overflow-hidden rounded-sm ring-1 ring-white/10`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />

                <span className="absolute top-4 left-4 font-display text-sm text-snow/50 tracking-widest">
                  {p.n}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center gap-2 text-[11px] font-display tracking-[0.2em] text-cls-red mb-2">
                    <span>{p.tag}</span>
                    <span className="text-snow/40">·</span>
                    <span className="text-snow/50">{p.year}</span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-snow mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-snow/60 mb-3 leading-relaxed">
                    {p.blurb}
                  </p>
                  {p.location && (
                    <p className="text-[11px] font-display tracking-[0.15em] text-snow/40 mb-3">
                      {p.location}
                    </p>
                  )}
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1 text-xs font-display tracking-[0.15em] text-snow hover:text-cls-red transition-colors"
                  >
                    BOOK SIMILAR
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
