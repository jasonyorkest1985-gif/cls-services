import { getDb, ensureLeadsTable } from "./_lib/db.js"

// Vercel Serverless Function — POST /api/booking
//
// This replaces the Base44 "Inquiry" entity. It receives { name, phone }
// from the Booking form and emails it to you via Resend so you get an
// instant notification for every lead. No database required.
//
// SETUP:
//   1. npm install resend
//   2. Create a free Resend account: https://resend.com
//   3. Add these two env vars in your Vercel project settings
//      (and in a local .env file for `vercel dev`):
//        RESEND_API_KEY=re_xxxxxxxx
//        LEAD_NOTIFICATION_EMAIL=you@yourdomain.com
//
// LOCAL DEV NOTE: Vite alone does not run /api routes — that's a Vercel
// serverless convention. To test this locally, install the Vercel CLI
// (`npm i -g vercel`) and run `vercel dev` instead of `npm run dev`.
// Without RESEND_API_KEY set, this function just logs the lead to the
// console instead of failing, so the form still works during development.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { name, phone, email, service, message, division } = req.body || {}

  if (!name || !phone) {
    return res.status(400).json({ error: "Name and phone are required" })
  }

  const VALID_DIVISIONS = ["hvac", "auto", "handyman"]

  const lead = {
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: email ? String(email).trim() : "",
    service: service ? String(service).trim() : "",
    message: message ? String(message).trim() : "",
    // Routes the lead to the right dashboard section (see src/data/divisions.js)
    division: VALID_DIVISIONS.includes(division) ? division : "hvac",
    // Pipeline status for the dashboard: new -> contacted -> scheduled -> closed
    status: "new",
    receivedAt: new Date().toISOString(),
  }

  // Persist to the shared leads table (both CLS sites write here; the
  // dashboard reads it). Failure to persist never fails the form —
  // the email below is the backup channel.
  try {
    const sql = getDb()
    if (sql) {
      await ensureLeadsTable(sql)
      await sql`
        INSERT INTO leads (company, division, name, phone, email, service, message, status)
        VALUES ('cls', ${lead.division}, ${lead.name}, ${lead.phone}, ${lead.email}, ${lead.service}, ${lead.message}, 'new')
      `
    } else {
      console.log("DATABASE_URL not set — lead not persisted:", lead)
    }
  } catch (dbErr) {
    console.error("Lead persistence failed:", dbErr)
  }

  const apiKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL

  if (!apiKey || !notifyEmail) {
    // No email configured yet — don't fail the form, just log so you can
    // still see leads coming in during local dev / before setup is done.
    console.log("New CLS Services lead (email not configured):", lead)
    return res.status(200).json({ ok: true, delivered: false })
  }

  try {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "CLS Services <leads@yourdomain.com>",
        to: notifyEmail,
        subject: `New ${lead.division.toUpperCase()} lead — ${lead.name}`,
        text: [
          `Division: ${lead.division}`,
          `Name: ${lead.name}`,
          `Phone: ${lead.phone}`,
          lead.email && `Email: ${lead.email}`,
          lead.service && `Service: ${lead.service}`,
          lead.message && `Details: ${lead.message}`,
          `Received: ${lead.receivedAt}`,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    })

    if (!emailRes.ok) {
      const errText = await emailRes.text()
      console.error("Resend error:", errText)
      // Still log the lead so it isn't lost even if email delivery failed.
      console.log("New CLS Services lead (email failed):", lead)
    }

    return res.status(200).json({ ok: true, delivered: emailRes.ok })
  } catch (err) {
    console.error("Booking handler error:", err)
    console.log("New CLS Services lead (error path):", lead)
    return res.status(200).json({ ok: true, delivered: false })
  }
}
