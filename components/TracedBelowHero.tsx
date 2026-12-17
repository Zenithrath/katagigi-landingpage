"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ALL_POLI } from "./LayananSection";
import { smoothScrollToId } from "./SmoothScrollProvider";

/* =========================================================================
   SHARED TRACED PRIMITIVES (Adapted to Kata Gigi Light Blue & White)
   ========================================================================= */

function TracedPill({
  children,
  variant = "dark",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "dark" | "white";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase leading-none tracking-[0.11em] whitespace-nowrap transition-colors ${
        variant === "white"
          ? "border-white/50 bg-white/8 text-white backdrop-blur-sm"
          : "border-[#102B46]/35 bg-white/45 text-[#102B46]"
      } ${className}`}
    >
      {children}
    </span>
  );
}

const DOT_COUNT = 28;

function DotWaveLink({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cta-dots relative inline-flex w-fit cursor-pointer items-center pb-2.5 text-[13.5px] font-medium text-[#102B46] transition-colors hover:text-[#264B6F] focus-visible:outline-none"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex h-2 items-end gap-[3px] overflow-hidden text-[#40A6D6]"
      >
        {Array.from({ length: DOT_COUNT }).map((_, i) => (
          <span
            key={i}
            className="cta-dots__dot h-[2.5px] w-[2.5px] shrink-0 rounded-full bg-current opacity-55"
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </span>
    </button>
  );
}

/* =========================================================================
   1. TRACED SCROLL-ILLUMINATING EDITORIAL REVEAL ("Kenapa Kata Gigi?")
   ========================================================================= */

const EDITORIAL_PARAGRAPH_1 =
  "Periksa gigi seharusnya terasa tenang, jujur, dan mudah diakses. Tanpa antre panjang, tanpa rasa khawatir, dan tanpa biaya yang mendadak muncul di akhir.";
const EDITORIAL_PARAGRAPH_2 =
  "Di Klinik Pratama Kata Gigi, setiap tindakan dimulai dari penjelasan dokter yang jelas dan estimasi biaya transparan — hadir di Alalak Utara Banjarmasin & Jl. STM Loktabat Banjarbaru.";

function RevealWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function TracedEditorialReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.55"],
  });

  const words1 = EDITORIAL_PARAGRAPH_1.split(" ");
  const words2 = EDITORIAL_PARAGRAPH_2.split(" ");
  const totalWords = words1.length + words2.length;

  return (
    <section
      aria-label="Kenapa Kata Gigi"
      className="relative z-20 overflow-hidden bg-[#0B223C] text-white"
    >
      {/* Ambient Soft Sky-Blue Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#40A6D6]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#2B8EC0]/14 blur-3xl"
      />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      >
        <div className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <h2>
              <TracedPill variant="white">Kenapa Kata Gigi?</TracedPill>
            </h2>
          </div>

          <div className="relative pl-7 sm:pl-10 lg:col-span-9">
            {/* Traced Signature Vertical Capsule-Dot Track Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 top-0 flex flex-col items-center"
            >
              <span className="h-9 w-[6px] shrink-0 rounded-full bg-[#7AD0F5]/30" />
              <span className="w-px grow bg-white/14" />
              <span className="h-9 w-[6px] shrink-0 rounded-full bg-[#7AD0F5]/30" />
            </div>

            <div className="max-w-[760px] space-y-6 text-[1.32rem] font-medium leading-[1.32] tracking-[-0.02em] text-white sm:text-[1.75rem] lg:text-[2.05rem]">
              <p className="flex flex-wrap gap-x-[0.28em] gap-y-[0.06em]">
                {words1.map((word, idx) => {
                  const start = idx / totalWords;
                  const end = (idx + 1) / totalWords;
                  return (
                    <RevealWord
                      key={`p1-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      start={start}
                      end={end}
                    />
                  );
                })}
              </p>

              <p className="flex flex-wrap gap-x-[0.28em] gap-y-[0.06em]">
                {words2.map((word, idx) => {
                  const globalIdx = words1.length + idx;
                  const start = globalIdx / totalWords;
                  const end = (globalIdx + 1) / totalWords;
                  return (
                    <RevealWord
                      key={`p2-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      start={start}
                      end={end}
                    />
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. TRACED EXPANDING FOCUS CAROUSEL ("Layanan Kami" — 6 Real Poli)
   ========================================================================= */

interface CarouselPoliItem {
  id: string;
  title: string;
  headline: string;
  categoryLabel: string;
  description: string;
  price: string;
  bookingLabel: string;
  image: string;
  objectPosition: string;
  dotLabel: string;
  dotPos: { left: string; top: string };
}

const CAROUSEL_POLI: CarouselPoliItem[] = [
  {
    id: ALL_POLI[0].id,
    title: ALL_POLI[0].title,
    headline: "Scaling rutin & checkup menyeluruh",
    categoryLabel: "Poli Umum · Mulai Rp 25 rb",
    description:
      "Bersihkan karang gigi mulai Rp 99 rb, pemeriksaan awal menyeluruh, dan dental spa dengan penanganan lembut.",
    price: ALL_POLI[0].price,
    bookingLabel: ALL_POLI[0].bookingLabel,
    image: "/images/clinic-vertical.jpg",
    objectPosition: "50% 28%",
    dotLabel: "SCALING 99RB",
    dotPos: { left: "58%", top: "78%" },
  },
  {
    id: ALL_POLI[1].id,
    title: ALL_POLI[1].title,
    headline: "Tambal estetik, veneer & bleaching",
    categoryLabel: "Poli Konservasi · Mulai Rp 100 rb",
    description:
      "Tambal komposit warna natural mulai Rp 200 rb, veneer mulai Rp 400 rb, bleaching mulai Rp 599 rb & perawatan saraf (PSA).",
    price: ALL_POLI[1].price,
    bookingLabel: ALL_POLI[1].bookingLabel,
    image: "/images/clinic-brand-wall.jpg",
    objectPosition: "50% 50%",
    dotLabel: "VENEER · BLEACHING",
    dotPos: { left: "52%", top: "24%" },
  },
  {
    id: ALL_POLI[2].id,
    title: ALL_POLI[2].title,
    headline: "Behel rapi & kontrol berkala",
    categoryLabel: "Poli Ortodonsia · Mulai Rp 150 rb",
    description:
      "Pemasangan behel metal, kontrol bulanan terukur, hingga retainer Hawley & clear untuk menjaga susunan gigi.",
    price: ALL_POLI[2].price,
    bookingLabel: ALL_POLI[2].bookingLabel,
    image: "/images/hero-clinic.jpg",
    objectPosition: "56% 50%",
    dotLabel: "ORTODONSIA",
    dotPos: { left: "56%", top: "76%" },
  },
  {
    id: ALL_POLI[3].id,
    title: ALL_POLI[3].title,
    headline: "Cabut gigi aman & odontektomi",
    categoryLabel: "Poli Bedah Mulut · Mulai Rp 150 rb",
    description:
      "Pencabutan minim nyeri dengan anestesi modern, penanganan gigi bungsu impaksi (odontektomi mulai Rp 1,25 jt) & bedah minor.",
    price: ALL_POLI[3].price,
    bookingLabel: ALL_POLI[3].bookingLabel,
    image: "/images/clinic-lounge.jpg",
    objectPosition: "50% 50%",
    dotLabel: "BEDAH MULUT",
    dotPos: { left: "54%", top: "28%" },
  },
  {
    id: ALL_POLI[4].id,
    title: ALL_POLI[4].title,
    headline: "Perawatan ramah untuk si kecil",
    categoryLabel: "Poli Pedodonsia · Mulai Rp 100 rb",
    description:
      "Tambal & cabut gigi anak, topikal aplikasi fluor, dan fissure sealant dengan pendekatan sabar tanpa rasa takut.",
    price: ALL_POLI[4].price,
    bookingLabel: ALL_POLI[4].bookingLabel,
    image: "/images/hero-clinic.jpg",
    objectPosition: "34% 52%",
    dotLabel: "GIGI ANAK",
    dotPos: { left: "55%", top: "78%" },
  },
  {
    id: ALL_POLI[5].id,
    title: ALL_POLI[5].title,
    headline: "Gigi tiruan & mahkota presisi",
    categoryLabel: "Poli Prostodonsia · Mulai Rp 500 rb",
    description:
      "Gigi palsu akrilik & valplast nyaman dipakai, mahkota crown estetik, serta night guard untuk fungsi kunyah optimal.",
    price: ALL_POLI[5].price,
    bookingLabel: ALL_POLI[5].bookingLabel,
    image: "/images/clinic-vertical.jpg",
    objectPosition: "50% 45%",
    dotLabel: "PROSTODONSIA",
    dotPos: { left: "50%", top: "26%" },
  },
];

export function TracedServicesCarousel({
  onSelectService,
}: {
  onSelectService: (bookingLabel: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileRailRef = useRef<HTMLDivElement | null>(null);

  // Desktop 3-card window sliding cleanly with activeIndex
  const windowStart = Math.max(
    0,
    Math.min(activeIndex - 1, CAROUSEL_POLI.length - 3)
  );
  const visibleDesktopCards = CAROUSEL_POLI.slice(
    windowStart,
    windowStart + 3
  ).map((item, offset) => ({ item, idx: windowStart + offset }));

  const goTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(nextIdx, CAROUSEL_POLI.length - 1));
    setActiveIndex(clamped);

    // Sync mobile horizontal scroll rail if visible
    const rail = mobileRailRef.current;
    if (rail) {
      const child = rail.children[clamped] as HTMLElement | undefined;
      if (child) {
        rail.scrollTo({
          left: child.offsetLeft - 16,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section
      id="layanan"
      className="relative z-20 overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#E5F3FC_100%)] py-16 text-[#102B46] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Traced 12-Col Section Header */}
        <div className="grid grid-cols-1 items-start gap-y-5 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-3 lg:col-span-2">
            <h2>
              <TracedPill variant="dark">Layanan Kami</TracedPill>
            </h2>
          </div>

          <div className="flex flex-col gap-3.5 md:col-span-6 lg:col-span-7">
            <p className="text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#102B46] sm:text-[2.15rem] lg:text-[2.4rem]">
              Perawatan lengkap.
              <br />
              <span className="text-[#264B6F]">Estimasi jelas sejak awal.</span>
            </p>
            <p className="max-w-[430px] text-[13.5px] leading-relaxed text-[#4B6985]">
              6 poli aktif dengan 80+ tindakan medis — dari scaling rutin mulai
              Rp 99 rb hingga ortodonsia, bedah mulut, dan perawatan gigi anak.
            </p>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            <DotWaveLink
              label="Reservasi sekarang"
              onClick={() => smoothScrollToId("reservasi")}
            />
          </div>
        </div>

        {/* DESKTOP (lg+): Traced Expanding-Width 3-Card Focus Carousel */}
        <div className="mt-12 hidden items-center gap-5 lg:flex">
          {visibleDesktopCards.map(({ item, idx }) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 cursor-pointer transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "w-[calc(40%-13.33px)]"
                    : "w-[calc(30%-13.33px)]"
                }`}
              >
                <div
                  className={`w-full transition-[opacity,filter] duration-500 ${
                    isActive ? "opacity-100 blur-0" : "opacity-60 blur-[4px]"
                  }`}
                >
                  {/* Upper Frosted Glass Card */}
                  <div className="flex flex-col rounded-[28px] bg-gradient-to-br from-white/95 to-white/75 p-3 shadow-[0_18px_42px_-24px_rgba(16,43,70,0.2)] ring-1 ring-white/80 backdrop-blur-md">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#E3F1FB]">
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ objectPosition: item.objectPosition }}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out"
                      />
                      {/* Subtle Top-Right Index Pill */}
                      <span className="absolute right-3 top-3 rounded-full bg-[#0F2740]/65 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur-md">
                        0{idx + 1}
                      </span>
                      {/* Traced Floating Indicator Dot */}
                      <div
                        className="absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-[#0F2740]/55 px-2.5 py-1 backdrop-blur-md"
                        style={{
                          left: item.dotPos.left,
                          top: item.dotPos.top,
                        }}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#7AD0F5] shadow-[0_0_10px_#7AD0F5]" />
                        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap">
                          {item.dotLabel}
                        </span>
                      </div>
                    </div>

                    {/* Expanding Title Inside Upper Card */}
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        gridTemplateRows: isActive ? "1fr" : "0fr",
                      }}
                      aria-hidden={!isActive}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="px-3 pb-2 pt-4">
                          <h3 className="text-[1.25rem] font-semibold leading-[1.2] tracking-[-0.02em] text-[#102B46]">
                            {item.headline}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Detached Lower Expanding Glass Detail Card (Signature Traced Motif!) */}
                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      gridTemplateRows: isActive ? "1fr" : "0fr",
                    }}
                    aria-hidden={!isActive}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="mt-2.5 flex flex-col gap-2.5 rounded-[28px] bg-gradient-to-br from-white/95 to-white/75 px-6 py-5 shadow-[0_14px_34px_-22px_rgba(16,43,70,0.16)] ring-1 ring-white/80 backdrop-blur-md">
                        <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#40A6D6]">
                          {item.categoryLabel}
                        </div>
                        <p className="text-[13px] leading-relaxed text-[#476480]">
                          {item.description}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService(item.bookingLabel);
                          }}
                          className="group mt-1 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[#102B46] transition-colors hover:text-[#40A6D6]"
                        >
                          <span>Booking {item.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#40A6D6] transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET (< lg): Smooth Swipeable Focus Rail */}
        <div
          ref={mobileRailRef}
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 lg:hidden"
        >
          {CAROUSEL_POLI.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="w-[82vw] max-w-[330px] shrink-0 snap-center"
            >
              <div className="flex flex-col rounded-[24px] bg-white/90 p-2.5 shadow-[0_14px_34px_-20px_rgba(16,43,70,0.16)] ring-1 ring-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#E3F1FB]">
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ objectPosition: item.objectPosition }}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0F2740]/65 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur-md">
                    0{idx + 1} · {item.dotLabel}
                  </span>
                </div>
                <div className="px-2.5 pb-1.5 pt-3.5">
                  <h3 className="text-[1.08rem] font-semibold leading-[1.22] tracking-[-0.02em] text-[#102B46]">
                    {item.headline}
                  </h3>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-2 rounded-[24px] bg-white/90 px-4 py-4 shadow-[0_12px_28px_-20px_rgba(16,43,70,0.14)] ring-1 ring-white">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#40A6D6]">
                  {item.categoryLabel}
                </div>
                <p className="text-[12.5px] leading-relaxed text-[#476480]">
                  {item.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(item.bookingLabel)}
                  className="mt-1 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-[#102B46]"
                >
                  <span>Booking {item.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#40A6D6]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Traced Circular Prev / Next Controls + Active Index */}
        <div className="mt-7 flex items-center justify-between gap-4 sm:mt-9">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Poli sebelumnya"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#102B46] shadow-[0_8px_20px_-10px_rgba(16,43,70,0.22)] transition-all hover:bg-[#F4FAFE] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === CAROUSEL_POLI.length - 1}
              aria-label="Poli berikutnya"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#102B46] shadow-[0_8px_20px_-10px_rgba(16,43,70,0.22)] transition-all hover:bg-[#F4FAFE] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {CAROUSEL_POLI.map((poli, i) => (
              <button
                key={poli.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Lihat ${poli.title}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-7 bg-[#264B6F]"
                    : "w-1.5 bg-[#264B6F]/25 hover:bg-[#40A6D6]"
                }`}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] font-semibold text-[#264B6F]/75">
              0{activeIndex + 1} / 0{CAROUSEL_POLI.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   3. TRACED STICKY SPLIT "CARA BERKUNJUNG" (How It Works)
   ========================================================================= */

interface JourneyStep {
  num: string;
  tag: string;
  title: string;
  footnote: string;
  image: string;
  objectPosition: string;
  badgePrimary: string;
  badgeSecondary: string;
  icon: "calendar" | "shield" | "sparkles" | "pin";
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: "01",
    tag: "Reservasi",
    title:
      "Pilih cabang Banjarmasin atau Banjarbaru, tentukan poli & jam praktik WITA langsung dari halaman ini.",
    footnote: "Konfirmasi slot cepat bersama admin WhatsApp tanpa antre lama.",
    image: "/images/clinic-vertical.jpg",
    objectPosition: "50% 24%",
    badgePrimary: "Sen–Sab · 09.00",
    badgeSecondary: "Slot prioritas",
    icon: "calendar",
  },
  {
    num: "02",
    tag: "Periksa",
    title:
      "Dokter memeriksa kondisi gigi secara teliti dan menjelaskan rencana serta rincian biaya sejak awal.",
    footnote: "Transparan sebelum tindakan dimulai — tanpa biaya tersembunyi.",
    image: "/images/clinic-brand-wall.jpg",
    objectPosition: "50% 50%",
    badgePrimary: "Estimasi awal",
    badgeSecondary: "Mulai Rp 25 rb",
    icon: "shield",
  },
  {
    num: "03",
    tag: "Tindakan",
    title:
      "Perawatan dilakukan dengan alat steril, anestesi modern, dan pendekatan lembut untuk dewasa maupun anak.",
    footnote: "6 poli medis aktif dengan 80+ layanan gigi dalam satu klinik.",
    image: "/images/hero-clinic.jpg",
    objectPosition: "50% 50%",
    badgePrimary: "Alat steril",
    badgeSecondary: "Minim nyeri",
    icon: "sparkles",
  },
  {
    num: "04",
    tag: "Kontrol",
    title:
      "Jadwal kontrol rutin diingatkan lewat WhatsApp agar hasil perawatan gigi tetap sehat jangka panjang.",
    footnote: "Hadir di Alalak Utara Banjarmasin & Jl. STM Loktabat Banjarbaru.",
    image: "/images/clinic-lounge.jpg",
    objectPosition: "50% 50%",
    badgePrimary: "2 Cabang aktif",
    badgeSecondary: "Rating 5.0★",
    icon: "pin",
  },
];

function StepBadgeIcon({ icon }: { icon: JourneyStep["icon"] }) {
  if (icon === "calendar") return <CalendarDays className="h-4 w-4 text-[#264B6F]" />;
  if (icon === "shield") return <ShieldCheck className="h-4 w-4 text-[#264B6F]" />;
  if (icon === "sparkles") return <Sparkles className="h-4 w-4 text-[#264B6F]" />;
  return <MapPin className="h-4 w-4 text-[#264B6F]" />;
}

export function TracedHowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-idx"));
            if (!Number.isNaN(idx)) setActiveStep(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const currentStep = JOURNEY_STEPS[activeStep] ?? JOURNEY_STEPS[0];

  return (
    <section
      id="alur"
      aria-label="Cara berkunjung ke Kata Gigi"
      className="relative z-20 bg-[#F5FAFE] text-[#102B46]"
    >
      {/* Sweeping Traced Rounded Bottom Shelf */}
      <div className="bg-[#E5F3FC] pb-16 pt-14 sm:pb-24 sm:pt-20 lg:rounded-b-[64px]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <div className="grid grid-cols-1 items-start gap-y-5 md:grid-cols-12 md:gap-x-6">
            <div className="md:col-span-3 lg:col-span-2">
              <h2>
                <TracedPill variant="dark">Cara Berkunjung</TracedPill>
              </h2>
            </div>

            <div className="md:col-span-6 lg:col-span-7">
              <p className="text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#102B46] sm:text-[2.15rem] lg:text-[2.4rem]">
                Reservasi mudah.
                <br />
                <span className="text-[#264B6F]">Perawatan tenang.</span>
              </p>
            </div>

            <div className="md:col-span-3 md:flex md:justify-end">
              <DotWaveLink
                label="Atur jadwal sekarang"
                onClick={() => smoothScrollToId("reservasi")}
              />
            </div>
          </div>

          {/* Sticky Left Photo + Scrolling Right Steps (Exact Traced Split) */}
          <div className="mt-12 grid grid-cols-1 gap-y-12 md:mt-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
            {/* Desktop Sticky Photo Stage */}
            <div className="hidden md:col-span-6 md:block">
              <div className="sticky top-24">
                <div className="relative aspect-[668/620] w-full overflow-hidden rounded-[28px] bg-[#D6EBF9] shadow-[0_24px_54px_-26px_rgba(16,43,70,0.24)]">
                  {JOURNEY_STEPS.map((step, idx) => (
                    <img
                      key={step.num}
                      src={step.image}
                      alt={`${step.tag} — Klinik Pratama Kata Gigi`}
                      style={{ objectPosition: step.objectPosition }}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
                        idx === activeStep ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}

                  {/* Traced Frosted Bottom-Left Floating Pill Badge */}
                  <div className="absolute bottom-4 left-4 z-10 inline-flex w-[min(290px,calc(100%-32px))] items-center justify-between gap-3 rounded-full bg-gradient-to-r from-white/90 to-white/72 px-4 py-3 shadow-[0_12px_28px_rgba(16,43,70,0.16)] backdrop-blur-md">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F5FD]">
                        <StepBadgeIcon icon={currentStep.icon} />
                      </span>
                      <span className="text-[13px] font-semibold text-[#102B46]">
                        {currentStep.badgePrimary}
                      </span>
                    </div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#40A6D6]">
                      {currentStep.badgeSecondary}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Steps Column */}
            <div className="flex flex-col gap-y-12 md:col-span-6 md:gap-y-24">
              {JOURNEY_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  ref={(node) => {
                    stepRefs.current[idx] = node;
                  }}
                  data-step-idx={idx}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="flex flex-col md:min-h-[340px]"
                >
                  {/* Mobile Inline Photo + Frosted Badge */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#D6EBF9] md:hidden">
                    <img
                      src={step.image}
                      alt={`${step.tag} — Klinik Pratama Kata Gigi`}
                      style={{ objectPosition: step.objectPosition }}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 z-10 inline-flex w-[min(265px,calc(100%-24px))] items-center justify-between gap-2 rounded-full bg-gradient-to-r from-white/90 to-white/75 px-3.5 py-2.5 backdrop-blur-md">
                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8F5FD]">
                          <StepBadgeIcon icon={step.icon} />
                        </span>
                        <span className="text-[12px] font-semibold text-[#102B46]">
                          {step.badgePrimary}
                        </span>
                      </div>
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#40A6D6]">
                        {step.badgeSecondary}
                      </span>
                    </div>
                  </div>

                  {/* Twin Mono Pills (01 + Label) */}
                  <div className="mt-5 flex items-center gap-1.5 md:mt-0">
                    <TracedPill variant="dark">{step.num}</TracedPill>
                    <TracedPill variant="dark">{step.tag}</TracedPill>
                  </div>

                  {/* Step Content with Traced Vertical Capsule Spine */}
                  <div className="relative mt-5 flex grow flex-col justify-between pl-6 sm:pl-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 top-0 flex flex-col items-center"
                    >
                      <span
                        className={`h-8 w-[6px] shrink-0 rounded-full transition-colors duration-300 ${
                          activeStep === idx
                            ? "bg-[#40A6D6]"
                            : "bg-[#264B6F]/22"
                        }`}
                      />
                      <span className="w-px grow bg-[#264B6F]/16" />
                      <span
                        className={`h-8 w-[6px] shrink-0 rounded-full transition-colors duration-300 ${
                          activeStep === idx
                            ? "bg-[#40A6D6]"
                            : "bg-[#264B6F]/22"
                        }`}
                      />
                    </div>

                    <p className="max-w-[380px] text-[1.2rem] font-semibold leading-[1.3] tracking-[-0.02em] text-[#102B46] sm:text-[1.4rem]">
                      {step.title}
                    </p>

                    <p className="mt-8 max-w-[360px] text-[13px] leading-relaxed text-[#4E6D88] md:mt-14">
                      {step.footnote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   4. TRACED CENTERED PILL-FRAMED SHOWCASE ("Standar Kata Gigi")
   ========================================================================= */

export function TracedClinicShowcase() {
  return (
    <section
      aria-label="Standar Klinik Pratama Kata Gigi"
      className="relative z-20 overflow-hidden bg-[#F5FAFE] py-16 text-[#102B46] sm:py-24"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-8 lg:px-10">
        {/* Centered Traced Vertical Capsule Stem */}
        <div
          aria-hidden="true"
          className="flex h-24 flex-col items-center sm:h-32"
        >
          <span className="h-7 w-[6px] shrink-0 rounded-full bg-[#40A6D6]/45" />
          <span className="w-px grow bg-[#264B6F]/18" />
          <span className="h-7 w-[6px] shrink-0 rounded-full bg-[#40A6D6]/45" />
        </div>

        <h2 className="mt-6">
          <TracedPill variant="dark">Standar Kata Gigi</TracedPill>
        </h2>

        <p className="mt-5 max-w-[680px] text-center text-[1.5rem] font-semibold leading-[1.18] tracking-[-0.03em] text-[#102B46] sm:text-[2.1rem]">
          Klinik pratama gigi yang bersih, modern, dan dipercaya pasien dengan
          rating 5.0★ di Google Maps
        </p>

        <div className="mt-5 text-center">
          <p className="text-[13.5px] font-semibold text-[#102B46]">
            Klinik Pratama Kata Gigi
          </p>
          <p className="mt-0.5 text-[12px] text-[#587691]">
            Sehat Tidak Harus Mahal · Banjarmasin &amp; Banjarbaru
          </p>
        </div>

        {/* Traced Iconic Giant Rounded-Full Pill Photo */}
        <div className="relative mt-9 aspect-[272/330] w-full max-w-[272px] overflow-hidden rounded-full bg-[#E1F0FB] shadow-[0_24px_60px_-24px_rgba(16,43,70,0.28)] sm:mt-10 md:aspect-[720/340] md:max-w-[680px]">
          <img
            src="/images/hero-clinic.jpg"
            alt="Resepsionis dan ruang tunggu nyaman Klinik Pratama Kata Gigi"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <p className="mt-8 max-w-[440px] text-center text-[13.5px] leading-relaxed text-[#4E6D88]">
          Dari pemeriksaan rutin hingga perawatan estetika dan bedah mulut,
          semua dirancang agar Anda merasa nyaman sejak langkah pertama masuk
          ruang tunggu.
        </p>

        {/* Traced White Callout Card with Overlapping Circular Clinic Thumbnails */}
        <div className="mt-12 flex w-full max-w-[880px] flex-col items-start gap-5 rounded-[20px] border border-[#264B6F]/10 bg-white p-5 shadow-[0_18px_46px_-26px_rgba(38,75,111,0.18)] sm:p-7 lg:flex-row lg:items-center lg:gap-7">
          <div className="flex shrink-0 items-center">
            <img
              src="/images/clinic-brand-wall.jpg"
              alt="Logo 3D dinding kayu Klinik Kata Gigi"
              loading="lazy"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-white sm:h-15 sm:w-15"
            />
            <img
              src="/images/clinic-lounge.jpg"
              alt="Ruang tunggu biru Klinik Kata Gigi"
              loading="lazy"
              className="-ml-4 h-12 w-12 rounded-full object-cover ring-2 ring-white sm:-ml-5 sm:h-15 sm:w-15"
            />
          </div>

          <div className="grow">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#40A6D6]">
              2 Cabang Aktif · Kalimantan Selatan
            </p>
            <p className="mt-1 max-w-[430px] text-[13px] leading-relaxed text-[#4E6D88]">
              Temukan lokasi terdekat di Jl. Perdagangan Alalak Utara
              Banjarmasin atau Jl. STM Loktabat Utara Banjarbaru.
            </p>
          </div>

          <button
            type="button"
            onClick={() => smoothScrollToId("cabang")}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#264B6F]/25 px-5 py-2 text-[12.5px] font-semibold text-[#102B46] transition-colors hover:border-[#40A6D6] hover:bg-[#F2F9FE]"
          >
            Lihat lokasi cabang
          </button>
        </div>
      </div>
    </section>
  );
}
