"use client";

import { useState, useEffect } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import FloatingElements from "@/components/FloatingElements";
import DestinationCards from "@/components/DestinationCards";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf6ef]">
      <FloatingElements />

      {/* Subtle noise texture overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      <div className="relative z-20 flex flex-col items-center px-6 py-16 md:py-24">
        {/* Top label */}
        <div className="mb-8 flex items-center gap-2 animate-fade-in">
          <span className="text-[#c9a98a] text-xs tracking-[0.3em] uppercase font-medium">
            ✈ Flight to
          </span>
        </div>

        {/* Main title */}
        <h1 className="animate-slide-up text-center">
          <span className="block font-display text-[clamp(3.5rem,12vw,9rem)] leading-none text-[#2d1f14] tracking-tight">
            Japan
          </span>
          <span
            className="block font-japanese text-[clamp(1.2rem,4vw,2.8rem)] text-[#c9573a] mt-2 tracking-widest animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            日本へ
          </span>
        </h1>

        {/* Date */}
        <p
          className="mt-5 text-[#8c7060] text-sm tracking-[0.25em] uppercase animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          May 10, 2026
        </p>

        {/* Divider */}
        <div
          className="mt-10 mb-10 flex items-center gap-4 w-full max-w-xs animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d4b8a0]" />
          <span className="text-[#c9573a] text-lg">🌸</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d4b8a0]" />
        </div>

        {/* Countdown */}
        <CountdownTimer />

        {/* Destination cards */}
        <DestinationCards />

        {/* Footer */}
        <footer
          className="mt-20 text-center animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          <p className="text-[#b09a88] text-xs tracking-widest uppercase">
            The adventure begins
          </p>
          <p className="text-[#c9573a] text-xl mt-1">🗾</p>
        </footer>
      </div>
    </main>
  );
}
