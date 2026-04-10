"use client";

import { useState, useEffect, useRef } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date("2026-05-10T00:00:00+09:00"); // JST
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface UnitProps {
  value: number;
  label: string;
  size?: "large" | "small";
}

function CountUnit({ value, label, size = "large" }: UnitProps) {
  const prevRef = useRef(value);
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    if (prevRef.current !== value) {
      setPopping(true);
      const t = setTimeout(() => setPopping(false), 300);
      prevRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const numClass =
    size === "large"
      ? "countdown-number text-[clamp(3.5rem,10vw,7rem)]"
      : "countdown-number text-[clamp(2.2rem,6vw,4.5rem)]";

  return (
    <div className="countdown-unit">
      <span
        className={`${numClass} ${popping ? "animate-number-pop" : ""}`}
      >
        {size === "large" ? String(value) : pad(value)}
      </span>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const allZero = Object.values(timeLeft).every((v) => v === 0);

  if (allZero) {
    return (
      <div className="text-center animate-fade-in">
        <p className="font-display text-5xl text-[#c9573a]">We&apos;re in Japan! 🎉</p>
        <p className="font-japanese text-2xl mt-2 text-[#8c7060]">ようこそ日本へ</p>
      </div>
    );
  }

  return (
    <div
      className="animate-fade-in w-full max-w-2xl"
      style={{ animationDelay: "0.4s" }}
    >
      {/* Main countdown */}
      <div className="flex items-end justify-center gap-4 md:gap-8">
        {/* Days — featured */}
        <div className="flex flex-col items-center">
          <span className="countdown-number text-[clamp(5rem,16vw,11rem)] leading-none text-[#2d1f14]">
            {timeLeft.days}
          </span>
          <span className="countdown-label text-[0.65rem]">
            {timeLeft.days === 1 ? "day" : "days"}
          </span>
        </div>

        {/* Separator */}
        <span className="countdown-number text-[clamp(2rem,6vw,5rem)] text-[#d4b8a0] mb-6 leading-none select-none">
          :
        </span>

        {/* H:M:S group */}
        <div className="flex items-end gap-2 md:gap-3 mb-1">
          <CountUnit value={timeLeft.hours} label="hrs" size="small" />
          <span className="countdown-number text-[clamp(1.5rem,4vw,3rem)] text-[#d4b8a0] mb-4 leading-none select-none">:</span>
          <CountUnit value={timeLeft.minutes} label="min" size="small" />
          <span className="countdown-number text-[clamp(1.5rem,4vw,3rem)] text-[#d4b8a0] mb-4 leading-none select-none">:</span>
          <CountUnit value={timeLeft.seconds} label="sec" size="small" />
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar days={timeLeft.days} />
    </div>
  );
}

function ProgressBar({ days }: { days: number }) {
  const totalDays = Math.ceil(
    (new Date("2026-05-10").getTime() - new Date("2026-04-11").getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const progress = Math.max(0, Math.min(100, ((totalDays - days) / totalDays) * 100));

  return (
    <div className="mt-10 px-4">
      <div className="relative h-px bg-[#e8ddd4] w-full rounded-full overflow-visible">
        <div
          className="absolute top-0 left-0 h-full bg-[#c9573a] rounded-full transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
        {/* Plane marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-base transition-all duration-1000"
          style={{ left: `${progress}%` }}
        >
          ✈
        </div>
      </div>
      <div className="flex justify-between mt-3">
        <span className="text-[0.6rem] text-[#b09a88] tracking-widest uppercase">Today</span>
        <span className="text-[0.6rem] text-[#c9573a] tracking-widest uppercase">Japan 🌸</span>
      </div>
    </div>
  );
}
