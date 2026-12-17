"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { faqs, site, waLink } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow="Informasi Pasien"
              title="Pertanyaan umum sebelum berkunjung."
              desc="Hal-hal yang paling sering ditanyakan pasien baru mengenai penjadwalan, kenyamanan tindakan, serta pembayaran."
            />

            <Reveal delay={80} className="mt-6">
              <div className="glass-card p-5">
                <p className="text-xs leading-relaxed text-[#526373]">
                  Punya pertanyaan medis atau administrasi lain? Tim resepsionis
                  kami aktif pada {site.hoursShort} WITA.
                </p>
                <a
                  href={waLink(
                    "Halo Admin KataGigi, saya memiliki pertanyaan sebelum reservasi jadwal."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#264B6F] transition-colors hover:text-[#0F2233]"
                >
                  <span>Tanya Resepsionis via WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#40A6D6]" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="glass-card divide-y divide-[#DDE5EC] px-5 sm:px-7">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={f.q} delay={i * 35}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#40A6D6]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[14.5px] font-bold leading-snug text-[#0F2233]">
                          {f.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`mt-0.5 h-4 w-4 shrink-0 text-[#264B6F] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-panel-${i}`}
                      className={`grid transition-all duration-200 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pl-8 text-[13.5px] leading-relaxed text-[#526373]">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
