import { Phone } from "lucide-react"

const COLUMNS = [
  {
    heading: "VISIT",
    lines: ["14151 FM 730 North", "Unit 100", "Azle, TX 76020"],
  },
  {
    heading: "HOURS",
    lines: ["By Appointment Only", "24/7 Online Booking"],
  },
  {
    heading: "TRUST",
    lines: ["Licensed & Insured", "$85 Service Call", "Certified Technicians"],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-display font-bold text-3xl tracking-tight">
                <span className="text-cls-red">C</span>
                <span className="text-snow">LS</span>
              </span>
              <span className="text-[11px] font-display font-medium tracking-[0.25em] text-snow/50">
                CLS SERVICES
              </span>
            </div>
            <p className="max-w-sm text-snow/50 text-sm leading-relaxed mb-5">
              HVAC Service &amp; Repair. Comfort. Performance. Dependable —
              that&rsquo;s CLS.
            </p>
            <a
              href="tel:+16828038346"
              className="inline-flex items-center gap-2 text-snow/70 hover:text-cls-red transition-colors"
            >
              <Phone className="w-4 h-4 text-cls-red" />
              <span className="font-display tracking-wide">
                (682) 803-8346
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-display font-semibold tracking-[0.25em] text-cls-red mb-4">
                  {col.heading}
                </h4>
                <ul className="space-y-1.5">
                  {col.lines.map((line) => (
                    <li key={line} className="text-sm text-snow/60">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-snow/30">
          <span>© {new Date().getFullYear()} CLS Services. All rights reserved.</span>
          <span>Azle, TX &amp; surrounding areas</span>
        </div>
      </div>
    </footer>
  )
}
