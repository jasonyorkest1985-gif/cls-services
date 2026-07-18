import { useState } from "react"
import { Phone, MapPin, Clock } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Reveal from "@/components/site/Reveal"
import { DIVISION_LIST, divisionForService, COMPANY } from "@/data/divisions"

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  service: DIVISION_LIST[0].services[0],
  message: "",
}

export default function Booking() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState("idle") // idle | submitting | success | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return

    setStatus("submitting")
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          division: divisionForService(form.service),
        }),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      setForm(INITIAL_FORM)
    } catch (err) {
      console.error("Booking submission failed:", err)
      setStatus("error")
    }
  }

  return (
    <section id="booking" className="relative py-28 sm:py-36">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-cls-red" />
              <span className="text-xs font-display font-semibold tracking-[0.3em] text-cls-red">
                BOOK A SERVICE CALL
              </span>
            </div>
            <h2 className="font-display font-bold leading-[0.9] tracking-tight text-5xl sm:text-6xl lg:text-7xl">
              <span className="block text-snow">SCHEDULE</span>
              <span className="block text-cls-red">COMFORT</span>
            </h2>
            <p className="mt-6 max-w-sm text-snow/60 text-base sm:text-lg">
              Tell us what&rsquo;s happening and we&rsquo;ll reach out to
              confirm your appointment. Flat $85 service call, fully licensed
              and insured.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href="tel:+16828038346"
                className="flex items-center gap-3 text-snow/70 hover:text-cls-red transition-colors"
              >
                <Phone className="w-4 h-4 text-cls-red shrink-0" />
                <span className="font-display tracking-wide">
                  (682) 803-8346
                </span>
              </a>
              <div className="flex items-center gap-3 text-snow/70">
                <MapPin className="w-4 h-4 text-cls-red shrink-0" />
                <span className="text-sm">
                  14151 FM 730 North, Unit 100 · Azle, TX 76020
                </span>
              </div>
              <div className="flex items-center gap-3 text-snow/70">
                <Clock className="w-4 h-4 text-cls-red shrink-0" />
                <span className="text-sm">By Appointment Only</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="space-y-6 max-w-md bg-black/20 border border-white/10 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(682) ..."
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Service</Label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="flex h-12 w-full border-0 border-b border-white/20 bg-transparent px-1 py-2 text-lg text-snow focus-visible:outline-none focus-visible:border-cls-red transition-colors"
                  >
                    {DIVISION_LIST.map((div) => (
                      <optgroup
                        key={div.id}
                        label={div.shortName}
                        className="bg-ink text-snow"
                      >
                        {div.services.map((s) => (
                          <option key={s} value={s} className="bg-ink text-snow">
                            {s}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">What&rsquo;s going on?</Label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe the issue or what you need..."
                  rows={3}
                  className="flex w-full border-0 border-b border-white/20 bg-transparent px-1 py-2 text-base text-snow placeholder:text-snow/30 focus-visible:outline-none focus-visible:border-cls-red transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "SENDING..." : "REQUEST SERVICE"}
              </Button>

              {status === "success" && (
                <p className="text-sm text-emerald-400">
                  Got it — a CLS technician will call you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-cls-red">
                  Something went wrong sending that. Call us directly at{" "}
                  <a href="tel:+16828038346" className="underline">
                    (682) 803-8346
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
