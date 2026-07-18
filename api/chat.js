// Vercel Serverless Function — POST /api/chat
// Backend for the CLS secretary chat widget. Same request/response shape
// as the AgencyBot pattern: { message, history } in, { reply } out.
//
// SETUP: add OPENAI_API_KEY in Vercel project settings (both sites).
// Until it's set, returns a graceful fallback pointing at the phones.

const SYSTEM_PROMPT = `You are the friendly front-desk assistant for CLS Services, a family of businesses in Azle, Texas:

1. CLS HVAC (the flagship) — heating, cooling, and general HVAC service for Azle and the surrounding region (Springtown, Lake Worth, Weatherford, Fort Worth). Flat $85 service call. Licensed & insured. By appointment only, but booking is available online 24/7. Phone: (682) 803-8346.
2. CLS Garage — auto body work, mechanical repair (American makes only), and restoration. Specializes in hot rods, muscle cars, and motorcycles. Run by Jamey Johnson, Manager of Body Shop & Restoration. Phone: (817) 901-4909.
3. CLS Handyman — general repairs and remodeling. Phone: (682) 803-8346.

Address: 14151 FM 730 North, Unit 100, Azle, TX 76020.

Your job: answer questions about services, hours, and pricing honestly; figure out which business the visitor needs; and guide them to either call the right number or fill out the booking form on this page (tell them to scroll to the "Schedule" section or tap Book Now). Keep replies short — 2-3 sentences, friendly Texas-neighborly tone, no corporate speak. If asked about pricing beyond the $85 HVAC service call, say quotes depend on the job and the fastest path is the booking form or a call. If someone describes an emergency (no heat in winter, no AC in a heatwave, gas smell), tell them to call immediately rather than use the form — and if they mention a gas smell, tell them to leave the building and call their gas company or 911 first. Never make up services, prices, or availability. Do not answer questions unrelated to CLS businesses — politely steer back.`

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { message, history } = req.body || {}
  if (!message || typeof message !== "string" || message.length > 1000) {
    return res.status(400).json({ error: "Invalid message" })
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return res.status(200).json({
      reply:
        "I'm not fully wired up yet! For HVAC or handyman work call (682) 803-8346, for the garage call Jamey at (817) 901-4909 — or use the booking form right on this page.",
    })
  }

  // Keep history bounded — last 12 turns is plenty of context
  const safeHistory = Array.isArray(history)
    ? history
        .filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
        .slice(-12)
    : []

  try {
    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        max_tokens: 300,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...safeHistory,
          { role: "user", content: message },
        ],
      }),
    })

    if (!aiRes.ok) {
      console.error("OpenAI error:", await aiRes.text())
      throw new Error("upstream")
    }

    const data = await aiRes.json()
    const reply =
      data.choices?.[0]?.message?.content ||
      "Sorry, I glitched — mind trying that again?"
    return res.status(200).json({ reply })
  } catch (err) {
    console.error("Chat handler error:", err)
    return res.status(200).json({
      reply:
        "I'm having trouble right now. Call us at (682) 803-8346 (HVAC/handyman) or (817) 901-4909 (garage), or use the booking form on this page.",
    })
  }
}
