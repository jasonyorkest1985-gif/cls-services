import { useState } from "react"
import { Wind, Car, Hammer, LayoutDashboard } from "lucide-react"
import { DIVISION_LIST } from "@/data/divisions"

// ---------------------------------------------------------------------------
// DASHBOARD SKELETON — structure only, intentionally minimal.
//
// This mirrors the Heads and Tails dashboard pattern: a sidebar of sections,
// one panel per division. The actual panel internals (lead tables, statuses
// new/contacted/scheduled/closed, stats) come from the Emily dashboard
// template — drop those components into DivisionPanel below.
//
// NOT YET WIRED:
//   - Auth: this route is currently public. Before real use, gate it
//     (Clerk, or a simple password check server-side). Do NOT ship leads
//     data on an unauthenticated route.
//   - Data: needs a leads API (extend api/booking.js to persist, or
//     point at the same store Emily uses).
// ---------------------------------------------------------------------------

const ICONS = { hvac: Wind, auto: Car, handyman: Hammer }

function DivisionPanel({ division }) {
  return (
    <div className="flex-1 p-8">
      <h2 className="font-display font-bold text-2xl tracking-wide mb-1">
        {division.name}
      </h2>
      <p className="text-sm text-snow/40 mb-8">{division.tagline}</p>

      {/* TEMPLATE SLOT: lead table / stats / status pipeline goes here.
          Expected lead shape (matches api/booking.js payload):
          { name, phone, email, service, message, division, receivedAt,
            status: "new" | "contacted" | "scheduled" | "closed" } */}
      <div className="border border-dashed border-white/15 rounded-sm p-10 text-center text-snow/30 text-sm">
        Lead pipeline for {division.shortName} — wire in the Emily dashboard
        template here.
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [active, setActive] = useState(DIVISION_LIST[0].id)
  const activeDivision = DIVISION_LIST.find((d) => d.id === active)

  return (
    <div className="min-h-screen flex bg-ink text-snow">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-white/10 p-6 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-8">
          <LayoutDashboard className="w-5 h-5 text-cls-red" />
          <span className="font-display font-bold tracking-wide">
            CLS DASHBOARD
          </span>
        </div>
        {DIVISION_LIST.map((d) => {
          const Icon = ICONS[d.id]
          const isActive = d.id === active
          return (
            <button
              key={d.id}
              onClick={() => setActive(d.id)}
              className={`flex items-center gap-3 px-3 py-2.5 text-left text-sm font-display tracking-wide rounded-sm transition-colors ${
                isActive
                  ? "bg-cls-red/10 text-cls-red border border-cls-red/30"
                  : "text-snow/60 hover:text-snow border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.75} />
              {d.shortName}
            </button>
          )
        })}
      </aside>

      <DivisionPanel division={activeDivision} />
    </div>
  )
}
