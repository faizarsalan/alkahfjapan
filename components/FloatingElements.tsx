"use client";

import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: number;
}

interface FloatingItem {
  id: number;
  emoji: string;
  top: string;
  left?: string;
  right?: string;
  delay: string;
  duration: string;
  size: string;
  opacity: number;
}

const EMOJIS: FloatingItem[] = [
  { id: 1, emoji: "⛩️", top: "8%", right: "4%", delay: "0s", duration: "7s", size: "2rem", opacity: 0.18 },
  { id: 2, emoji: "🗻", top: "15%", left: "3%", delay: "1s", duration: "8s", size: "2.5rem", opacity: 0.15 },
  { id: 3, emoji: "🍣", top: "72%", right: "6%", delay: "2s", duration: "6s", size: "1.6rem", opacity: 0.2 },
  { id: 4, emoji: "🏯", top: "55%", left: "4%", delay: "0.5s", duration: "9s", size: "2rem", opacity: 0.15 },
  { id: 5, emoji: "🎋", top: "85%", left: "8%", delay: "1.5s", duration: "7.5s", size: "1.8rem", opacity: 0.18 },
  { id: 6, emoji: "🍜", top: "30%", right: "5%", delay: "3s", duration: "8s", size: "1.6rem", opacity: 0.18 },
  { id: 7, emoji: "🎐", top: "42%", right: "3%", delay: "0.8s", duration: "10s", size: "1.8rem", opacity: 0.15 },
  { id: 8, emoji: "🌊", top: "90%", right: "10%", delay: "2.5s", duration: "7s", size: "1.6rem", opacity: 0.13 },
];

export default function FloatingElements() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 18}s`,
      duration: `${12 + Math.random() * 10}s`,
      size: `${0.5 + Math.random() * 0.7}rem`,
      opacity: 0.3 + Math.random() * 0.4,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Falling cherry blossom petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-petal-fall"
          style={{
            left: p.left,
            top: "-20px",
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
            opacity: p.opacity,
          }}
        >
          🌸
        </div>
      ))}

      {/* Floating ambient emoji icons */}
      {EMOJIS.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float select-none"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
            animationDuration: item.duration,
            fontSize: item.size,
            opacity: item.opacity,
          }}
        >
          {item.emoji}
        </div>
      ))}

      {/* Soft background blobs */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #f2c4ce 0%, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #d4b8a0 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #f9e8d8 0%, transparent 60%)" }}
      />
    </div>
  );
}
