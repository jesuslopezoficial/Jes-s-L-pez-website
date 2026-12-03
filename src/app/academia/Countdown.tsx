"use client";

import { useSyncExternalStore } from "react";
import { MASTERCLASS_START } from "@/lib/academia";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const secondsLeft = () =>
  Math.max(0, Math.floor((Date.parse(MASTERCLASS_START) - Date.now()) / 1000));

export default function Countdown() {
  const left = useSyncExternalStore(subscribe, secondsLeft, () => 0);

  if (left === 0) return null;

  const units = [
    ["Días", Math.floor(left / 86400)],
    ["Horas", Math.floor(left / 3600) % 24],
    ["Min", Math.floor(left / 60) % 60],
    ["Seg", left % 60],
  ] as const;

  return (
    <div className="flex justify-center gap-3 mb-8">
      {units.map(([label, value]) => (
        <div key={label} className="w-20 border border-white/10 bg-black py-3">
          <p className="text-3xl font-black text-[#C9A227] tabular-nums">{value}</p>
          <p className="text-xs text-[#888] uppercase tracking-widest">{label}</p>
        </div>
      ))}
    </div>
  );
}
