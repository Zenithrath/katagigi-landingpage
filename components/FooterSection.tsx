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
    <footer className="relative z-20 bg-[#F5FAFE] px-4 pb-6 pt-4 sm:px-8 sm:pb-8 lg:px-10">
      {/* @mvp_Subha Glowing Footer Container adapted to Kata Gigi Light Blue & White */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[26px] border border-[#40A6D6]/25 bg-white shadow-[0_24px_60px_-24px_rgba(38,75,111,0.18)]">
        {/* Top Glowing Sky-Blue Edge Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#40A6D6] to-transparent"
        />

        {/* Ambient Sky-Blue Radial Glow Halos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[82%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(64,166,214,0.22)_0%,rgba(64,166,214,0.06)_48%,transparent_75%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-12 h-52 w-52 rounded-full bg-[#40A6D6]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-[#264B6F]/10 blur-3xl"
        />

        {/* Main 4-Column Responsive Footer Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-12 lg:gap-6">
          {/* Col 1: Brand Column (Transparent Official Logo) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <img
              src="/images/katagigi-logo.png"
              alt="Kata Gigi — Sehat Tidak Harus Mahal"
              width={136}
              height={99}
              className="h-10 w-auto object-contain"
              draggable={false}
            />
            <p className="mt-3 text-[12.5px] font-medium text-[#264B6F]">
              Sehat Tidak Harus Mahal
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#40A6D6]/25 bg-[#F2F9FE] px-3 py-1 text-[11px] font-medium text-[#1D3F5F]">
              <Clock className="h-3 w-3 text-[#40A6D6]" />
              <span>Senin – Sabtu · 09.00–21.00 WITA</span>
            </div>
          </div>

          {/* Col 2: Real 6 Poli Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
              Poli &amp; Layanan
            </h3>
            <ul className="mt-3 space-y-1.5 text-[12.5px]">
              {ALL_POLI.map((poli) => (
                <li key={poli.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(poli.bookingLabel)}
                    className="cursor-pointer text-[#385875] transition-colors hover:text-[#102B46]"
                  >
                    {poli.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: 2 Branch Locations */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
              Lokasi Cabang
            </h3>
            <ul className="mt-3 space-y-3 text-[12px]">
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
                      <span>{branch.shortLabel}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="mt-0.5 block pl-4 text-[11.5px] leading-snug text-[#5A7892]">
                      {branch.id === "banjarmasin"
                        ? "Jl. Perdagangan No. 2, Alalak Utara"
                        : "Jl. STM, Loktabat Utara"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct WhatsApp Contacts */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
              Kontak WA
            </h3>
            <ul className="mt-3 space-y-2.5 text-[12px]">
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

        {/* Bottom Copyright Strip */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-2 border-t border-[#264B6F]/10 bg-[#F8FCFF]/70 px-6 py-3.5 text-[11.5px] text-[#617E97] sm:flex-row sm:px-8">
          <p>© 2026 Klinik Pratama Kata Gigi</p>
          <p>katagigi.com · Banjarmasin &amp; Banjarbaru</p>
        </div>
      </div>
    </footer>
  );
}
