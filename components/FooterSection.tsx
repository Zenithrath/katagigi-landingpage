"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { BRANCH_LIST } from "./CabangSection";
import { ALL_POLI } from "./LayananSection";

export default function FooterSection({
  onSelectService,
}: {
  onSelectService: (bookingLabel: string) => void;
}) {
  return (
    <footer className="relative z-20 bg-[#F5FAFE] px-4 pb-6 pt-3 sm:px-8 sm:pb-8 lg:px-10">
      {/* Glowing Footer Container (Compact 2-Column Mobile · 4-Column Desktop) */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-[#40A6D6]/25 bg-white shadow-[0_20px_54px_-24px_rgba(38,75,111,0.18)] sm:rounded-[26px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#40A6D6] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-52 w-[82%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(64,166,214,0.22)_0%,rgba(64,166,214,0.06)_48%,transparent_75%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-12 h-48 w-48 rounded-full bg-[#40A6D6]/14 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-2 gap-x-5 gap-y-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-6">
          {/* Brand Row (Full-width compact top bar on mobile, 4 cols on desktop) */}
          <div className="col-span-2 flex flex-wrap items-center justify-between gap-3 border-b border-[#264B6F]/8 pb-4 lg:col-span-4 lg:block lg:border-b-0 lg:pb-0">
            <div>
              <img
                src="/images/katagigi-logo.png"
                alt="Kata Gigi — Sehat Tidak Harus Mahal"
                width={124}
                height={90}
                className="h-9 w-auto object-contain sm:h-10"
                draggable={false}
              />
              <p className="mt-1.5 hidden text-[12.5px] font-medium text-[#264B6F] lg:block">
                Sehat Tidak Harus Mahal
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#40A6D6]/25 bg-[#F2F9FE] px-2.5 py-1 text-[10.5px] font-medium text-[#1D3F5F] lg:mt-3 lg:px-3 lg:text-[11px]">
              <Clock className="h-3 w-3 text-[#40A6D6]" />
              <span>Sen–Sab · 09.00–21.00</span>
            </div>
          </div>

          {/* Col 2: Real 6 Poli Links */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6] sm:text-[10.5px]">
              Poli
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[12px] sm:text-[12.5px]">
              {ALL_POLI.map((poli) => (
                <li key={poli.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(poli.bookingLabel)}
                    className="cursor-pointer text-left text-[#385875] transition-colors hover:text-[#102B46]"
                  >
                    {poli.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Cabang (Combined compact location + WA on Mobile; split 2 cols on Desktop) */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6] sm:text-[10.5px]">
              Cabang
            </h3>
            <ul className="mt-2.5 space-y-3 text-[11.5px] sm:text-[12px]">
              {BRANCH_LIST.map((branch) => (
                <li key={branch.id}>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    <span className="inline-flex items-center gap-1 font-semibold text-[#102B46] transition-colors group-hover:text-[#40A6D6]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#40A6D6]" />
                      <span>
                        {branch.id === "banjarmasin"
                          ? "Banjarmasin"
                          : "Banjarbaru"}
                      </span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#5A7892] lg:pl-4">
                      {branch.id === "banjarmasin"
                        ? "Jl. Perdagangan No. 2"
                        : "Jl. STM, Loktabat"}
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${branch.waNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#264B6F] lg:hidden"
                  >
                    <Phone className="h-2.5 w-2.5 text-[#40A6D6]" />
                    <span>{branch.phone.replace("+62 ", "0")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Dedicated WA Column on Desktop */}
          <div className="hidden lg:col-span-2 lg:block">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
              Kontak WA
            </h3>
            <ul className="mt-2.5 space-y-2.5 text-[12px]">
              {BRANCH_LIST.map((branch) => (
                <li key={branch.id}>
                  <span className="block text-[10.5px] font-medium text-[#6C88A1]">
                    {branch.id === "banjarmasin" ? "Banjarmasin" : "Banjarbaru"}
                  </span>
                  <a
                    href={`https://wa.me/${branch.waNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[#1D3F5F] transition-colors hover:text-[#40A6D6]"
                  >
                    <Phone className="h-3 w-3 text-[#40A6D6]" />
                    <span>{branch.phone.replace("+62 ", "0")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#264B6F]/10 bg-[#F8FCFF]/70 px-5 py-3 text-[11px] text-[#617E97] sm:px-8 sm:text-[11.5px]">
          <p>© 2026 Kata Gigi</p>
          <p>katagigi.com</p>
        </div>
      </div>
    </footer>
  );
}
