const ITEMS = [
  "AZLE, TX",
  "SPRINGTOWN, TX",
  "LAKE WORTH, TX",
  "WEATHERFORD, TX",
  "24/7 ONLINE BOOKING",
  "LICENSED & INSURED",
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS] // doubled for seamless -50% loop

  return (
    <div className="relative border-y border-white/10 py-5 overflow-hidden bg-black/30">
      <div className="flex w-max animate-marquee">
        {[...row, ...row].map((item, i) => (
          <span
            key={i}
            className="flex items-center font-display text-sm tracking-[0.25em] text-snow/40 px-6 whitespace-nowrap"
          >
            {item}
            <span className="ml-6 text-cls-red">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
