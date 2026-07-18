// Shared Neon helper for serverless functions.
// Needs DATABASE_URL env var (Neon connection string) in Vercel.
// Auto-creates the leads table on first use so there's no migration step.
import { neon } from "@neondatabase/serverless"

let ensured = false

export function getDb() {
  const url = process.env.DATABASE_URL
  if (!url) return null
  return neon(url)
}

export async function ensureLeadsTable(sql) {
  if (ensured) return
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id          SERIAL PRIMARY KEY,
      company     TEXT NOT NULL DEFAULT 'cls',
      division    TEXT NOT NULL DEFAULT 'hvac',
      name        TEXT NOT NULL,
      phone       TEXT NOT NULL,
      email       TEXT DEFAULT '',
      vehicle     TEXT DEFAULT '',
      service     TEXT DEFAULT '',
      message     TEXT DEFAULT '',
      status      TEXT NOT NULL DEFAULT 'new',
      received_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `
  ensured = true
}
