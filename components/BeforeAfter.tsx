"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { smileResult } from "@/data/content";

export default function BeforeAfter() {
  const [value, setValue] = useState(50);

  return (
    <figure className="glass-card overflow-hidden p-2.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0F2233]">
        <img
          src={smileResult.image}
          alt="Ilustrasi hasil perawatan gigi sesudah tindakan"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <img
          src={smileResult.image}
          alt="Ilustrasi kondisi gigi sebelum tindakan"
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            clipPath: `inset(0 ${100 - value}% 0 0)`,
            filter: "sepia(0.42) saturate(0.8) brightness(0.84) contrast(1.04)",
          }}
          loading="lazy"
        />

        <span className="pill-3d-navy pointer-events-none absolute left-3 top-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
          Sebelum
        </span>
        <span className="glass-pill pointer-events-none absolute right-3 top-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F2233]">
          Sesudah
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10"
          style={{ left: `${value}%` }}
        >
          <div className="absolute inset-y-0 -left-px w-0.5 bg-white/90 shadow-sm" />
          <div className="pill-3d-navy absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
          aria-label="Geser untuk membandingkan ilustrasi sebelum dan sesudah perawatan"
        />
      </div>

      <figcaption className="flex items-center justify-between gap-4 px-3 pb-1.5 pt-3 text-xs">
        <div>
          <p className="font-bold text-[#0F2233]">{smileResult.label}</p>
          <p className="mt-0.5 text-[11px] text-[#526373]">{smileResult.note}</p>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#264B6F]">
          Geser ↔
        </span>
      </figcaption>
    </figure>
  );
}
