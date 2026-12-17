"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { services, site, waLink } from "@/data/content";

export default function Layanan() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0];

  return (
    <section id="layanan" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#264B6F]">
              <span aria-hidden="true" className="h-px w-6 bg-[#40A6D6]" />
              Layanan &amp; Tarif
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233] sm:text-4xl">
              Pilihan Perawatan Unggulan Kami
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526373]">
              Klik salah satu kartu layanan untuk melihat rincian tindakan serta estimasi
              biaya resmi di seluruh cabang KataGigi.
            </p>
          </Reveal>

          <Reveal delay={70} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {services.map((s, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={s.code}
                    id={`service-tab-${s.code}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`glass-card glass-card-hover group flex flex-col overflow-hidden p-2 text-left transition-all ${
                      isSelected
                        ? "ring-2 ring-[#264B6F] bg-white/95 shadow-[0_18px_36px_-14px_rgba(38,75,111,0.28)]"
                        : ""
                    } ${idx === 0 ? "sm:-translate-y-2" : ""}`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF2F8]">
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span
                        className={`absolute left-2 top-2 px-2 py-0.5 font-mono text-[10px] font-bold ${
                          isSelected
                            ? "pill-3d-navy"
                            : "glass-pill text-[#0F2233]"
                        }`}
                      >
                        {s.code}
                      </span>
                    </div>
                    <div className="mt-2.5 px-1 pb-1">
                      <h3 className="line-clamp-1 text-xs font-bold text-[#0F2233]">
                        {s.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#264B6F]">
                        {s.startPrice}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Sharp Glass Featured Service Detail Card */}
        <Reveal delay={110} className="mt-8">
          <div
            key={active.code}
            id={`service-panel-${active.code}`}
            className="glass-card animate-fade overflow-hidden p-4 sm:p-6 lg:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="grid gap-4 sm:grid-cols-12 lg:col-span-6">
                <div className="hidden flex-col justify-between gap-3 sm:col-span-4 sm:flex">
                  <div className="border border-white/80 bg-white/70 p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#40A6D6]">
                      Layanan {active.code}
                    </span>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[#526373]">
                      Tarif pasti disampaikan dokter sebelum tindakan dimulai.
                    </p>
                  </div>
                  <div className="border border-white/80 bg-white/70 p-4">
                    <p className="text-xs font-bold text-[#0F2233]">Konsultasi Awal</p>
                    <p className="mt-1 text-[11.5px] text-[#526373]">
                      Gratis bagi pasien baru ({site.hoursShort}).
                    </p>
                    <a
                      href={waLink(
                        `Halo Admin KataGigi, saya ingin berkonsultasi mengenai layanan ${active.title}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#264B6F] hover:text-[#0F2233]"
                    >
                      <span>Tanya Dokter</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#40A6D6]" />
                    </a>
                  </div>
                </div>

                <div className="relative overflow-hidden border border-white/80 bg-[#EAF2F8] sm:col-span-8">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="h-64 w-full object-cover sm:h-80"
                  />
                  {active.tag && (
                    <span className="pill-3d-navy absolute right-3 top-3 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
                      {active.tag}
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DDE5EC] pb-4">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#40A6D6]">
                      Rincian Tarif Resmi
                    </span>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2233] sm:text-[1.75rem]">
                      {active.title}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-[11px] uppercase tracking-wider text-[#526373]">
                      Estimasi mulai
                    </span>
                    <span className="font-mono text-xl font-bold text-[#264B6F]">
                      {active.startPrice}
                    </span>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[#526373]">
                  {active.desc}
                </p>

                <dl className="mt-5 divide-y divide-[#DDE5EC] border border-white/90 bg-white/75 px-4 shadow-xs">
                  {active.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="flex items-center gap-2 font-medium text-[#0F2233]">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#40A6D6]" />
                        <span>{item.name}</span>
                      </dt>
                      <dd className="shrink-0 font-mono text-[13px] font-semibold text-[#264B6F]">
                        {item.price}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={waLink(
                      `Halo Admin KataGigi, saya ingin reservasi layanan ${active.title}. Mohon info jadwal yang tersedia.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary inline-flex flex-1 items-center justify-center gap-2 px-6 py-3 text-xs font-semibold sm:flex-initial sm:text-[13px]"
                  >
                    <span>Reservasi {active.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#reservasi"
                    className="btn-secondary inline-flex items-center justify-center px-5 py-3 text-xs font-semibold sm:text-[13px]"
                  >
                    Isi Formulir
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
