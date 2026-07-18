import { useEffect, useRef, useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { COMPANY } from "@/data/divisions"

// Secretary chat widget — adapted from the AgencyBot pattern.
// Talks to /api/chat (see api/chat.js). Requires OPENAI_API_KEY in Vercel;
// without it the backend answers with a phone-number fallback, so this is
// safe to ship either way.

export const CHAT_WIDGET_ENABLED = true

const GREETING = {
  role: "assistant",
  content:
    "Hey! I'm the CLS assistant — HVAC, garage, and handyman questions all welcome. What can I help you with?",
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState([GREETING])
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, thinking, open])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || thinking) return
    const userMsg = { role: "user", content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setThinking(true)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages }),
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "Sorry — try that again?" },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm having connection trouble. Call (682) 803-8346 or use the booking form on this page.",
        },
      ])
    } finally {
      setThinking(false)
    }
  }

  if (!CHAT_WIDGET_ENABLED) return null

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-cls-red text-white flex items-center justify-center shadow-lg hover:bg-cls-redDim transition-colors"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm h-[28rem] border border-white/15 bg-ink shadow-2xl rounded-sm overflow-hidden flex flex-col">
          <div className="bg-black/40 border-b border-white/10 px-4 py-3 shrink-0">
            <p className="font-display font-bold tracking-wide text-snow">
              {COMPANY.name} ASSISTANT
            </p>
            <p className="text-[11px] text-snow/40">HVAC · Auto · Handyman</p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 text-sm leading-relaxed rounded-sm ${
                  m.role === "user"
                    ? "ml-auto bg-cls-red/15 border border-cls-red/30 text-snow"
                    : "bg-white/5 border border-white/10 text-snow/90"
                }`}
              >
                {m.content}
              </div>
            ))}
            {thinking && (
              <div className="max-w-[85%] px-3 py-2 text-sm rounded-sm bg-white/5 border border-white/10 text-snow/50">
                ...
              </div>
            )}
          </div>

          <div className="p-3 border-t border-white/10 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about service, pricing, booking..."
              className="flex-1 bg-transparent border border-white/15 rounded-sm px-3 py-2 text-sm text-snow placeholder:text-snow/30 focus:outline-none focus:border-cls-red transition-colors"
            />
            <button
              onClick={sendMessage}
              disabled={thinking}
              aria-label="Send message"
              className="px-3 bg-cls-red text-white rounded-sm hover:bg-cls-redDim transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
