"use client";

const destinations = [
  {
    emoji: "🌸",
    name: "Tokyo",
    japanese: "東京",
    note: "Sakura & neon lights",
  },
  {
    emoji: "🦌",
    name: "Kyoto",
    japanese: "京都",
    note: "Ancient temples & geisha",
  },
  {
    emoji: "🐙",
    name: "Osaka",
    japanese: "大阪",
    note: "Takoyaki & Dotonbori",
  },
  {
    emoji: "🌊",
    name: "Kamakura",
    japanese: "鎌倉",
    note: "The Great Buddha by the sea",
  },
  {
    emoji: "🏯",
    name: "Kobe",
    japanese: "神戸",
    note: "Wagyu & harbor views",
  },
  {
    emoji: "⛩️",
    name: "Nara",
    japanese: "奈良",
    note: "Free-roaming sacred deer",
  },
];

export default function DestinationCards() {
  return (
    <section
      className="mt-20 w-full max-w-2xl animate-fade-in"
      style={{ animationDelay: "0.6s" }}
    >
      {/* Section header */}
      <div className="text-center mb-8">
        <p className="text-[#8c7060] text-xs tracking-[0.3em] uppercase">
          Places we&apos;ll explore
        </p>
        <div className="mt-3 flex items-center gap-3 justify-center">
          <div className="h-px w-12 bg-[#d4b8a0]" />
          <span className="text-[#c9573a] text-sm">旅程</span>
          <div className="h-px w-12 bg-[#d4b8a0]" />
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {destinations.map((dest, i) => (
          <div
            key={dest.name}
            className="card-hover rounded-2xl border border-[#ede0d4] bg-white/60 backdrop-blur-sm p-4 md:p-5 animate-fade-in"
            style={{ animationDelay: `${0.7 + i * 0.08}s` }}
          >
            <div className="text-2xl mb-2">{dest.emoji}</div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg text-[#2d1f14]">
                {dest.name}
              </span>
              <span className="font-japanese text-xs text-[#b09a88]">
                {dest.japanese}
              </span>
            </div>
            <p className="mt-1 text-[0.65rem] text-[#8c7060] leading-relaxed tracking-wide">
              {dest.note}
            </p>
          </div>
        ))}
      </div>

      {/* Little train animation strip */}
      <div className="mt-12 relative overflow-hidden h-10">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-px bg-[#e8ddd4]" />
        </div>
        <div
          className="absolute animate-drift flex items-center gap-1 text-lg"
          style={{ animationDuration: "18s", animationDelay: "1s", top: "50%", transform: "translateY(-50%)" }}
        >
          <span>🚅</span>
          <span className="text-[0.5rem] text-[#d4b8a0] tracking-widest uppercase font-body">
            Shinkansen
          </span>
        </div>
      </div>
    </section>
  );
}
