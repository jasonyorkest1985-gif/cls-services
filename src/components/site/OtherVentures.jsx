import { Wind, Car, Hammer } from "lucide-react"
import Reveal from "@/components/site/Reveal"

const VENTURES = [
  {
    Icon: Wind,
    name: "CLS HVAC",
    tag: "You're looking at it",
    copy: "Heating and cooling service across Azle and the surrounding region — the flagship, and where CLS started.",
    current: true,
    images: [],
  },
  {
    Icon: Car,
    name: "CLS GARAGE",
    tag: "American Muscle & Restoration",
    copy: "A partner venture run with Jamey — a small shop that punches above its weight. We don't chase German dashboard software, we live for American iron. Hot rods, muscle cars, and motorcycles brought back to life.",
    current: false,
    contactName: "Jamey Johnson",
    contactRole: "Manager, Body Shop & Restoration",
    contactPhoneDisplay: "(817) 901-4909",
    contactPhoneHref: "tel:+18179014909",
    // Freely-licensed stock (Pexels) — swap for real shop photos once Jamey
    // sends them. Not the real CLS Garage, just holding the spot.
    images: [
      {
        src: "https://images.pexels.com/photos/12400626/pexels-photo-12400626.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Classic hot rod and motorcycles inside a garage",
      },
      {
        src: "https://images.pexels.com/photos/2377894/pexels-photo-2377894.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Sport motorcycle detail shot, reflective fuel tank",
      },
    ],
  },
  {
    Icon: Hammer,
    name: "CLS HANDYMAN",
    tag: "Repairs & Remodels",
    copy: "The same standard of work that keeps your system running handles the rest of the house too — patch jobs up to full remodels.",
    current: false,
    images: [],
  },
]

export default function OtherVentures() {
  return (
    <section className="relative py-20 sm:py-24 border-t border-white/10 bg-black/20">
      <div className="container">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-white/20" />
            <span className="text-xs font-display font-semibold tracking-[0.3em] text-snow/40">
              THE CLS FAMILY
            </span>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <p className="max-w-lg text-snow/50 text-sm mb-10">
            CLS started with HVAC — the name now covers a couple of other
            crews too. Same ownership, same standard.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {VENTURES.map(
            (
              {
                Icon,
                name,
                tag,
                copy,
                current,
                contactName,
                contactRole,
                contactPhoneDisplay,
                contactPhoneHref,
                images,
              },
              i
            ) => (
              <Reveal key={name} delay={i * 90}>
                <div
                  className={`h-full flex flex-col border ${
                    current
                      ? "border-cls-red/40 bg-cls-red/5"
                      : "border-white/10"
                  }`}
                >
                  {images && images.length > 0 && (
                    <div className="grid grid-cols-2 gap-px bg-white/10">
                      {images.map((img) => (
                        <div key={img.src} className="aspect-square overflow-hidden">
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="p-6">
                    <Icon
                      className={`w-6 h-6 mb-4 ${
                        current ? "text-cls-red" : "text-snow/60"
                      }`}
                      strokeWidth={1.75}
                    />
                    <h3 className="font-display font-bold text-lg tracking-wide mb-1">
                      {name}
                    </h3>
                    <p
                      className={`text-[11px] font-display tracking-[0.15em] mb-3 ${
                        current ? "text-cls-red" : "text-snow/40"
                      }`}
                    >
                      {tag}
                    </p>
                    <p className="text-sm text-snow/50 leading-relaxed mb-4">
                      {copy}
                    </p>

                    {!current && contactName && (
                      <div className="pt-3 border-t border-white/10">
                        <p className="text-xs text-snow/70">{contactName}</p>
                        <p className="text-[11px] text-snow/40 mb-2">
                          {contactRole}
                        </p>
                        <a
                          href={contactPhoneHref}
                          className="text-xs font-display font-semibold tracking-[0.15em] text-snow/60 hover:text-cls-red transition-colors"
                        >
                          {contactPhoneDisplay} →
                        </a>
                      </div>
                    )}

                    {!current && !contactName && (
                      <a
                        href="tel:+16828038346"
                        className="text-xs font-display font-semibold tracking-[0.15em] text-snow/60 hover:text-cls-red transition-colors"
                      >
                        CALL TO ASK →
                      </a>
                    )}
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
