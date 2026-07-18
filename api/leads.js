// Vercel Serverless Function — /api/leads (CLS Services project only)
// The dashboard's data source. Reads/updates the shared leads table that
// BOTH sites write to (garage leads show up here too).
//
// AUTH: shared-secret token. Set DASHBOARD_TOKEN in Vercel to a long
// random string; the dashboard asks for it once and sends it as a
// Bearer header. This is deliberately simple — proper login (Clerk)
// comes with the full Emily dashboard build. Until then, the token is
// the only thing between the internet and your lead list, so make it
// long and don't share it.
//
//   GET   /api/leads?division=hvac&company=cls   → { leads: [...] }
//   PATCH /api/leads   body: { id, status }      → { ok: true }
import { getDb, ensureLeadsTable } from "./_lib/db.js"

const VALID_STATUSES = ["new", "contacted", "scheduled", "closed"]

function authorized(req) {
  const token = process.env.DASHBOARD_TOKEN
  if (!token) return false // no token configured = locked shut, not open
  const header = req.headers.authorization || ""
  return header === `Bearer ${token}`
}

export default async function handler(req, res) {
  if (!authorized(req)) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const sql = getDb()
  if (!sql) {
    return res.status(503).json({ error: "DATABASE_URL not configured" })
  }
  await ensureLeadsTable(sql)

  if (req.method === "GET") {
    const { division, company } = req.query || {}
    const rows = await sql`
      SELECT id, company, division, name, phone, email, vehicle, service,
             message, status, received_at
      FROM leads
      WHERE (${division || null}::text IS NULL OR division = ${division || null})
        AND (${company || null}::text IS NULL OR company = ${company || null})
      ORDER BY received_at DESC
      LIMIT 200
    `
    return res.status(200).json({ leads: rows })
  }

  if (req.method === "PATCH") {
    const { id, status } = req.body || {}
    if (!Number.isInteger(id) || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid id or status" })
    }
    await sql`UPDATE leads SET status = ${status} WHERE id = ${id}`
    return res.status(200).json({ ok: true })
  }

  return res.status(405).json({ error: "Method not allowed" })
}
