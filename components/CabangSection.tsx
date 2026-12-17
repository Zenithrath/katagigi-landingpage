"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarCheck2, Clock, MapPin, Phone } from "lucide-react";

export type BranchId = "banjarmasin" | "banjarbaru";

export interface BranchInfo {
  id: BranchId;
  shortLabel: string;
  title: string;
  areaBadge: string;
  address: string;
  hours: string;
  closedNote: string;
  phone: string;
  waNumber: string;
  mapsUrl: string;
  mapsEmbed: string;
  slots: string[];
}

export const BRANCH_LIST: BranchInfo[] = [
  {
    id: "banjarmasin",
    shortLabel: "Banjarmasin · Alalak Utara",
    title: "Kata Gigi Banjarmasin",
    areaBadge: "CBG-01 · Banjarmasin",
    address:
      "Jl. Perdagangan No. 2, RT.23, Alalak Utara, Kec. Banjarmasin Utara, Banjarmasin 70124",
    hours: "Senin – Sabtu · 09.00 – 20.30 WITA",
    closedNote: "Minggu tutup",
    phone: "+62 821-7775-5795",
    waNumber: "6282177755795",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.%20Perdagangan%20No.%202%2C%20Alalak%20Utara%2C%20Banjarmasin%20Utara",
    mapsEmbed:
      "https://www.google.com/maps?q=Jl.+Perdagangan+No.+2,+Alalak+Utara,+Banjarmasin+Utara,+Kota+Banjarmasin&output=embed",
    slots: ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30", "19:00"],
  },
  {
    id: "banjarbaru",
    shortLabel: "Banjarbaru · Loktabat",
    title: "Kata Gigi Banjarbaru (Loktabat)",
    areaBadge: "CBG-02 · Banjarbaru",
    address:
      "Jl. STM, Loktabat Utara, Kec. Banjarbaru Utara, Kota Banjarbaru, Kalimantan Selatan",
    hours: "Senin – Sabtu · 09.00 – 21.00 WITA",
    closedNote: "Minggu tutup",
    phone: "+62 821-5618-8789",
    waNumber: "6282156188789",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kata%20Gigi%20Jalan%20STM%20Loktabat%20Utara%20Banjarbaru",
    mapsEmbed:
      "https://www.google.com/maps?q=Jalan+STM+Loktabat+Utara+Banjarbaru+Kalimantan+Selatan&output=embed",
    slots: [
      "09:00",
      "10:30",
      "13:00",
      "14:30",
      "16:00",
      "17:30",
      "19:00",
      "20:00",
    ],
  },
];

export default function CabangSection({
  onSelectBranchForBooking,
}: {
  onSelectBranchForBooking: (branchId: BranchId) => void;
}) {
  const [activeBranchId, setActiveBranchId] = useState<BranchId>("banjarmasin");
  const [mapActive, setMapActive] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const mapBoxRef = useRef<HTMLDivElement | null>(null);

  // Mount the embed only after layout has settled so Google sizes the map to the full box.
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setMapReady(true))
    );
    return () => cancelAnimationFrame(id);
  }, []);

  // Release the map's scroll/touch lock as soon as the user touches anywhere else.
  useEffect(() => {
    if (!mapActive) return;
    const release = (e: Event) => {
      if (!mapBoxRef.current?.contains(e.target as Node)) setMapActive(false);
    };
    document.addEventListener("pointerdown", release, true);
    const timer = window.setTimeout(() => setMapActive(false), 12000);
    return () => {
      document.removeEventListener("pointerdown", release, true);
      window.clearTimeout(timer);
    };
  }, [mapActive]);
  const activeBranch =
    BRANCH_LIST.find((b) => b.id === activeBranchId) ?? BRANCH_LIST[0];

  return (
    <section
      id="cabang"
      className="relative z-20 bg-white px-4 py-9 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Compact Header + iOS-Style Segmented Branch Toggle */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-[1.35rem] font-semibold tracking-[-0.03em] text-[#102B46] sm:text-[clamp(1.4rem,2.2vw,1.85rem)]">
            Lokasi Cabang
          </h2>

          <div
            role="tablist"
            aria-label="Pilih lokasi cabang Kata Gigi"
            className="relative grid w-full grid-cols-2 rounded-xl border border-[#264B6F]/10 bg-[#F2F8FD] p-1 sm:inline-grid sm:w-auto"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-gradient-to-r from-[#40A6D6] to-[#2B8EC0] shadow-[0_4px_12px_rgba(64,166,214,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.22,1.08,0.36,1)] ${
                activeBranchId === "banjarbaru"
                  ? "translate-x-full"
                  : "translate-x-0"
              }`}
            />
            {BRANCH_LIST.map((branch) => {
              const selected = activeBranchId === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`relative z-10 min-h-[38px] cursor-pointer rounded-lg px-3 py-1.5 text-center text-[12px] font-semibold transition-colors duration-200 sm:px-4 ${
                    selected
                      ? "text-white"
                      : "text-[#264B6F]/75 hover:text-[#102B46]"
                  }`}
                >
                  <span className="sm:hidden">
                    {branch.id === "banjarmasin" ? "Banjarmasin" : "Banjarbaru"}
                  </span>
                  <span className="hidden sm:inline">{branch.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Proportionate Card + Slim Map on Mobile */}
        <div className="mt-4 grid grid-cols-1 items-stretch gap-3.5 sm:mt-6 md:grid-cols-12 md:gap-4">
          <div className="flex flex-col justify-between rounded-2xl border border-[#264B6F]/10 bg-[#F7FBFF] p-4 sm:p-5 md:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#264B6F] ring-1 ring-[#40A6D6]/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#40A6D6]" />
                {activeBranch.areaBadge}
              </span>

              <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[#102B46]">
                {activeBranch.title}
              </h3>

              <dl className="mt-4 space-y-3 text-[12.5px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#40A6D6]" />
                  <dd className="leading-relaxed text-[#1D3F5F]">
                    {activeBranch.address}
                  </dd>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#40A6D6]" />
                  <dd className="font-medium text-[#1D3F5F]">
                    {activeBranch.hours}{" "}
                    <span className="font-normal text-[#627F99]">
                      ({activeBranch.closedNote})
                    </span>
                  </dd>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                  <dd>
                    <a
                      href={`tel:${activeBranch.phone.replace(/[^+\d]/g, "")}`}
                      className="font-mono text-[12.5px] font-semibold text-[#132F4A] hover:text-[#40A6D6]"
                    >
                      {activeBranch.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectBranchForBooking(activeBranch.id)}
                className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#264B6F] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-[0_8px_18px_rgba(38,75,111,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B3A58]"
              >
                <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" />
                <span>Booking</span>
              </button>

              <a
                href={activeBranch.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-[#264B6F]/15 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#264B6F] transition-colors hover:border-[#40A6D6] hover:text-[#102B46]"
              >
                <span>Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div
            ref={mapBoxRef}
            className="relative h-[195px] overflow-hidden rounded-2xl border border-[#264B6F]/10 bg-[#EAF4FC] md:col-span-7 md:h-auto md:min-h-[290px]"
            onMouseLeave={() => setMapActive(false)}
          >
            {mapReady && (
            <iframe
              key={activeBranch.id}
              title={`Peta lokasi ${activeBranch.title}`}
              src={activeBranch.mapsEmbed}
              className={`absolute inset-0 h-full w-full border-0 ${
                mapActive ? "pointer-events-auto" : "pointer-events-none"
              }`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            )}
            {!mapActive && (
              <button
                type="button"
                onClick={() => setMapActive(true)}
                aria-label="Aktifkan interaksi peta Google Maps"
                className="absolute inset-0 flex cursor-pointer items-end justify-end bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40A6D6]"
              >
                <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#132F4A] shadow-sm ring-1 ring-[#264B6F]/10 backdrop-blur-sm">
                  Klik peta untuk geser
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
