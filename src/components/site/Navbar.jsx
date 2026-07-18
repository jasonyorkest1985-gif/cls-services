import { useEffect, useState } from "react"
import { Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { label: "SERVICES", href: "#services" },
  { label: "WORK", href: "#work" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "WHY CLS", href: "#why-cls" },
  { label: "BOOKING", href: "#booking" },
]

const PHONE_DISPLAY = "(682) 803-8346"
const PHONE_HREF = "tel:+16828038346"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ink/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <span className="font-display font-bold text-3xl tracking-tight">
            <span className="text-cls-red">C</span>
            <span className="text-snow">L</span>
            <span className="text-snow">S</span>
          </span>
          <span className="hidden sm:flex flex-col leading-[1.05] text-[11px] font-display font-medium tracking-[0.25em] text-snow/60">
            <span>CLS</span>
            <span>SERVICES</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-display font-medium tracking-[0.15em] text-snow/70 hover:text-cls-red transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: phone + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-sm text-snow/80 hover:text-cls-red transition-colors"
          >
            <Phone className="w-4 h-4 text-cls-red" strokeWidth={2} />
            <span className="font-display tracking-wide">{PHONE_DISPLAY}</span>
          </a>
          <Button asChild size="sm">
            <a href="#booking">BOOK NOW</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-snow"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-ink/95 backdrop-blur-xl border-b border-white/10 px-6 pb-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-display tracking-[0.15em] text-snow/80"
            >
              {link.label}
            </a>
          ))}
          <a href={PHONE_HREF} className="flex items-center gap-2 text-sm text-snow/80">
            <Phone className="w-4 h-4 text-cls-red" />
            {PHONE_DISPLAY}
          </a>
          <Button asChild className="w-full">
            <a href="#booking">BOOK NOW</a>
          </Button>
        </div>
      )}
    </header>
  )
}
