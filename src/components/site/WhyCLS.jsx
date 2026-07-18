import { ShieldCheck, CalendarClock, Clock, DollarSign } from "lucide-react"
import Reveal from "@/components/site/Reveal"

const STATS = [
  {
    Icon: ShieldCheck,
    title: "LICENSED & INSURED",
    copy: "Certified, accountable technicians on every job.",
  },
  {
    Icon: CalendarClock,
    title: "24/7 ONLINE BOOKING",
    copy: "Schedule your service any hour, any day.",
  },
  {
    Icon: Clock,
    title: "BY APPOINTMENT ONLY",
    copy: "Focused, on-time visits — no surprise drop-ins.",
  },
  {
    Icon: DollarSign,
    title: "$85 SERVICE CALL",
    copy: "Transparent flat-rate diagnostic, upfront.",
  },
]

export default function WhyCLS() {
  return (
    <section id="why-cls" className="relative py-28 sm:py-36">
      <div className="container">
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-px bg-cls-red" />
            <span className="text-xs font-display font-semibold tracking-[0.3em] text-cls-red">
              THE CLS STANDARD
            </span>
            <span className="flex-1 h-px bg-white/10" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-display font-bold leading-[0.95] tracking-tight text-center text-[11vw] sm:text-[6.5vw] lg:text-[5.5vw]">
            <span className="block text-snow">COMFORT.</span>
            <span className="block text-snow">PERFORMANCE.</span>
            <span className="block text-cls-red">DEPENDABLE.</span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 max-w-xl mx-auto text-center text-snow/50 text-sm sm:text-base">
            Three words built into every call, every install, every season.
            That&rsquo;s CLS — and it&rsquo;s how we&rsquo;ve earned Azle&rsquo;s
            trust.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-14">
          {STATS.map(({ Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div>
                <Icon className="w-6 h-6 text-cls-red mb-4" strokeWidth={1.75} />
                <h3 className="font-display font-semibold text-lg tracking-wide mb-2">
                  {title}
                </h3>
                <p className="text-sm text-snow/50 leading-relaxed">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
