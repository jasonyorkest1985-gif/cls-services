import { useEffect, useState } from "react"
import { Wind, Car, Hammer, LayoutDashboard, RefreshCw, Phone } from "lucide-react"
import { DIVISION_LIST } from "@/data/divisions"

// ---------------------------------------------------------------------------
// CLS DASHBOARD — live lead pipeline, v1.
// Reads /api/leads (shared table both sites write to — garage tickets
// show up here too). Access is gated by the DASHBOARD_TOKEN entered on
// load; the token is only kept in memory, so a refresh re-asks. The full
// Emily-style dashboard (real login, stats, richer pipeline) replaces
// this shell next build.
// ---------------------------------------------------------------------------

const ICONS = { hvac: Wind, auto: Car, handyman: Hammer }
const STATUSES = ["new", "contacted", "scheduled", "closed"]
const STATUS_STYLE = {
  new: "text-cls-red border-cls-red/40 bg-cls-red/10",
  contacted: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  scheduled: "text-sky-400 border-sky-400/40 bg-sky-400/10",
  closed: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
}

function LeadRow({ lead, token, onStatusChange }) {
  const [saving, setSaving] = useState(false)

  const updateStatus = async (status) => {
    setSaving(true)
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: lead.id, status }),
      })
      if (res.ok) onStatusChange(lead.id, status)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="border border-white/10 bg-black/20 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-semibold text-snow">{lead.name}</span>
          <span className="text-[10px] font-display tracking-[0.15em] px-1.5 py-0.5 border border-white/15 text-snow/50">
            {lead.company.toUpperCase()}
          </span>
          {lead.service && (
            <span className="text-xs text-snow/50">{lead.service}</span>
          )}
        </div>
        <a
          href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}
          className="inline-flex items-center gap-1.5 text-sm text-snow/70 hover:text-cls-red transition-colors mt-1"
        >
          <Phone className="w-3.5 h-3.5" />
          {lead.phone}
        </a>
        {lead.vehicle && (
          <p className="text-xs text-snow/50 mt-1">Vehicle: {lead.vehicle}</p>
        )}
        {lead.message && (
          <p className="text-sm text-snow/60 mt-1 line-clamp-2">{lead.message}</p>
        )}
        <p className="text-[11px] text-snow/30 mt-1">
          {new Date(lead.received_at).toLocaleString()}
        </p>
      </div>
      <select
        value={lead.status}
        disabled={saving}
        onChange={(e) => updateStatus(e.target.value)}
        className={`shrink-0 text-xs font-display tracking-wide px-2 py-1.5 border rounded-sm bg-ink focus:outline-none disabled:opacity-50 ${STATUS_STYLE[lead.status]}`}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s} className="bg-ink text-snow">
            {s.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function Dashboard() {
  const [token, setToken] = useState("")
  const [entered, setEntered] = useState(false)
  const [active, setActive] = useState(DIVISION_LIST[0].id)
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const load = async (tok) => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/leads", {
        headers: { Authorization: `Bearer ${tok}` },
      })
      if (res.status === 401) {
        setError("Wrong token.")
        setEntered(false)
        return
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setError(body.error || "Couldn't load leads.")
        return
      }
      const data = await res.json()
      setLeads(data.leads || [])
      setEntered(true)
    } catch {
      setError("Connection problem.")
    } finally {
      setLoading(false)
    }
  }

  const onStatusChange = (id, status) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
  }

  const activeDivision = DIVISION_LIST.find((d) => d.id === active)
  const divisionLeads = leads.filter((l) => l.division === active)
  const counts = Object.fromEntries(
    DIVISION_LIST.map((d) => [
      d.id,
      leads.filter((l) => l.division === d.id && l.status === "new").length,
    ])
  )

  if (!entered) {
    return (
      <div className="min-h-screen bg-ink text-snow flex items-center justify-center p-6">
        <div className="w-full max-w-sm border border-white/10 bg-black/20 p-8">
          <div className="flex items-center gap-2 mb-6">
            <LayoutDashboard className="w-5 h-5 text-cls-red" />
            <span className="font-display font-bold tracking-wide">CLS DASHBOARD</span>
          </div>
          <p className="text-sm text-snow/60 mb-4">Enter the dashboard token.</p>
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && token && load(token)}
            placeholder="Token"
            className="w-full bg-transparent border border-white/15 rounded-sm px-3 py-2 text-snow placeholder:text-snow/30 focus:outline-none focus:border-cls-red mb-4"
          />
          <button
            onClick={() => token && load(token)}
            disabled={loading || !token}
            className="w-full py-2.5 bg-cls-red text-white font-display text-sm tracking-wider hover:bg-cls-redDim transition-colors disabled:opacity-50"
          >
            {loading ? "CHECKING..." : "OPEN"}
          </button>
          {error && <p className="text-sm text-cls-red mt-3">{error}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-ink text-snow">
      <aside className="w-64 shrink-0 border-r border-white/10 p-6 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-8">
          <LayoutDashboard className="w-5 h-5 text-cls-red" />
          <span className="font-display font-bold tracking-wide">CLS DASHBOARD</span>
        </div>
        {DIVISION_LIST.map((d) => {
          const Icon = ICONS[d.id]
          const isActive = d.id === active
          return (
            <button
              key={d.id}
              onClick={() => setActive(d.id)}
              className={`flex items-center justify-between px-3 py-2.5 text-left text-sm font-display tracking-wide rounded-sm transition-colors ${
                isActive
                  ? "bg-cls-red/10 text-cls-red border border-cls-red/30"
                  : "text-snow/60 hover:text-snow border border-transparent"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4" strokeWidth={1.75} />
                {d.shortName}
              </span>
              {counts[d.id] > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 bg-cls-red text-white rounded-full">
                  {counts[d.id]}
                </span>
              )}
            </button>
          )
        })}
        <button
          onClick={() => load(token)}
          disabled={loading}
          className="mt-auto flex items-center gap-2 text-xs font-display tracking-wide text-snow/50 hover:text-snow transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          REFRESH
        </button>
      </aside>

      <div className="flex-1 p-8 overflow-y-auto">
        <h2 className="font-display font-bold text-2xl tracking-wide mb-1">
          {activeDivision.name}
        </h2>
        <p className="text-sm text-snow/40 mb-8">
          {divisionLeads.length} lead{divisionLeads.length === 1 ? "" : "s"} ·{" "}
          {counts[active]} new
        </p>

        {divisionLeads.length === 0 ? (
          <div className="border border-dashed border-white/15 rounded-sm p-10 text-center text-snow/30 text-sm">
            No leads yet for {activeDivision.shortName}.
          </div>
        ) : (
          <div className="space-y-3 max-w-3xl">
            {divisionLeads.map((lead) => (
              <LeadRow
                key={lead.id}
                lead={lead}
                token={token}
                onStatusChange={onStatusChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
