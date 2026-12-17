"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
   2. TRACED STICKY SPLIT "CARA BERKUNJUNG" (How It Works)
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
