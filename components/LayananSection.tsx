"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Baby,
  ChevronRight,
  Crown,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export interface PoliService {
  id: string;
  code: string;
  title: string;
  bookingLabel: string;
  price: string;
  shortPrice: string;
  highlights: string;
  icon: React.ReactNode;
}

export const LEFT_POLI: PoliService[] = [
  {
    id: "umum",
    code: "UM",
    title: "Umum & Scaling",
    bookingLabel: "Umum · Scaling & Checkup",
    price: "Mulai Rp 25 rb",
    shortPrice: "Rp 25 rb+",
    highlights: "Checkup · Scaling 99 rb · Dental Spa",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: "konservasi",
    code: "KV",
    title: "Konservasi",
    bookingLabel: "Konservasi · Tambal & Veneer",
    price: "Mulai Rp 100 rb",
    shortPrice: "Rp 100 rb+",
    highlights: "Tambal · Veneer · Bleaching · PSA",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    id: "ortodonsia",
    code: "ORTO",
    title: "Ortodonsia",
    bookingLabel: "Ortodonsia · Behel & Kontrol",
    price: "Mulai Rp 150 rb",
    shortPrice: "Rp 150 rb+",
    highlights: "Behel Metal · Kontrol · Retainer",
    icon: <Smile className="h-4 w-4" />,
  },
];

export const RIGHT_POLI: PoliService[] = [
  {
    id: "bedah-mulut",
    code: "BM",
    title: "Bedah Mulut",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
    price: "Mulai Rp 150 rb",
    shortPrice: "Rp 150 rb+",
    highlights: "Cabut Gigi · Gigi 8 · Odontektomi",
    icon: <Stethoscope className="h-4 w-4" />,
  },
  {
    id: "pedodonsia",
    code: "PDO",
    title: "Pedodonsia",
    bookingLabel: "Pedodonsia · Gigi Anak",
    price: "Mulai Rp 100 rb",
    shortPrice: "Rp 100 rb+",
    highlights: "Cabut & Tambal Anak · Fluor · Sealant",
    icon: <Baby className="h-4 w-4" />,
  },
  {
    id: "prostodonsia",
    code: "PRO",
    title: "Prostodonsia",
    bookingLabel: "Prostodonsia · Gigi Palsu & Crown",
    price: "Mulai Rp 500 rb",
    shortPrice: "Rp 500 rb+",
    highlights: "Akrilik · Valplast · Crown · Guard",
    icon: <Crown className="h-4 w-4" />,
  },
];

export const ALL_POLI: PoliService[] = [...LEFT_POLI, ...RIGHT_POLI];

const COMPACT_STATS = [
  { value: 2, suffix: "", label: "Cabang" },
  { value: 6, suffix: "", label: "Poli" },
  { value: 80, suffix: "+", label: "Tindakan" },
  { value: 99, suffix: "rb", label: "Scaling" },
];

function DesktopPoliCard({
  item,
  direction,
  delay,
  onSelect,
}: {
  item: PoliService;
  direction: "left" | "right";
  delay: number;
  onSelect: (label: string) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item.bookingLabel)}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        x: direction === "left" ? 3 : -3,
        transition: { duration: 0.18 },
      }}
      className="group flex min-h-[76px] w-full cursor-pointer items-center gap-3 rounded-xl border border-[#264B6F]/10 bg-white/95 px-3.5 py-3 text-left shadow-[0_6px_20px_-16px_rgba(38,75,111,0.2)] transition-colors duration-200 hover:border-[#40A6D6]/55 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40A6D6]"
    >
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FD] text-[#264B6F] transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-[#40A6D6] group-hover:to-[#264B6F] group-hover:text-white">
        {item.icon}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#102B46]">
            {item.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] font-semibold text-[#40A6D6]">
            {item.price}
          </span>
        </div>
        <p className="mt-0.5 truncate text-[11.5px] text-[#587691]">
          {item.highlights}
        </p>
      </div>

      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#A0B8CC] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#40A6D6]" />
    </motion.button>
  );
}

function InlineStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [done, setDone] = useState(false);

  const spring = useSpring(0, { stiffness: 60, damping: 15 });
  const display = useTransform(spring, (v) => Math.floor(v));

  useEffect(() => {
    if (inView && !done) {
      spring.set(value);
      setDone(true);
    }
  }, [inView, done, spring, value]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center px-2 py-2.5 text-center sm:px-3 sm:py-3"
    >
      <div className="flex items-baseline text-[17px] font-bold tracking-tight text-[#102B46] sm:text-[22px]">
        <motion.span>{display}</motion.span>
        {suffix && (
          <span className="ml-0.5 text-[11px] font-semibold text-[#40A6D6] sm:text-[13px]">
            {suffix}
          </span>
        )}
      </div>
      <span className="mt-0.5 text-[10.5px] font-medium text-[#5A7892] sm:text-[11.5px]">
        {label}
      </span>
    </div>
  );
}

export default function LayananSection({
  onSelectService,
}: {
  onSelectService: (bookingLabel: string) => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      id="layanan"
      ref={sectionRef}
      className="relative z-20 -mt-5 overflow-hidden rounded-t-[24px] bg-gradient-to-b from-[#F5FAFE] via-white to-[#F5FAFE] px-4 py-10 text-[#102B46] shadow-[0_-18px_42px_rgba(19,47,74,0.08)] sm:rounded-t-[32px] sm:px-8 sm:py-16 lg:px-10"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: y1 }}
        className="pointer-events-none absolute -left-10 top-12 hidden h-48 w-48 rounded-full bg-[#40A6D6]/8 blur-3xl md:block"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: y2 }}
        className="pointer-events-none absolute -right-10 bottom-12 hidden h-52 w-52 rounded-full bg-[#264B6F]/6 blur-3xl md:block"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header: Left-Aligned Minimal on Mobile · Centered Editorial on Desktop */}
        <div className="mb-5 flex items-baseline justify-between md:mb-9 md:flex-col md:items-center md:text-center">
          <div className="md:flex md:flex-col md:items-center">
            <span className="hidden font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#40A6D6] md:inline-block">
              6 Poli · 80+ Tindakan
            </span>
            <h2 className="text-[1.35rem] font-semibold tracking-[-0.03em] text-[#102B46] md:mt-1.5 md:text-[clamp(1.45rem,2.4vw,1.95rem)]">
              Layanan
            </h2>
            <span className="mt-2.5 hidden h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#40A6D6] to-[#264B6F] md:block" />
          </div>
          <span className="font-mono text-[10.5px] font-medium text-[#40A6D6] md:hidden">
            6 Poli · Tap booking
          </span>
        </div>

        {/* MOBILE (< md): Clean Apple-Style Grouped Minimalist List (Zero Duplicate Photo Bloat!) */}
        <div className="divide-y divide-[#264B6F]/8 overflow-hidden rounded-2xl border border-[#264B6F]/10 bg-white shadow-[0_8px_24px_-16px_rgba(38,75,111,0.14)] md:hidden">
          {ALL_POLI.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectService(item.bookingLabel)}
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition-colors active:bg-[#F1F8FD]"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF7FE] text-[#264B6F]">
                {item.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#102B46]">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate text-[11.5px] text-[#607D97]">
                  {item.highlights}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <span className="font-mono text-[11.5px] font-semibold text-[#40A6D6]">
                  {item.shortPrice}
                </span>
                <ChevronRight className="h-4 w-4 text-[#A7BFCF]" />
              </div>
            </button>
          ))}
        </div>

        {/* TABLET & DESKTOP (md+): Signature 3-Column Showcase with Real Vertical Clinic Photo */}
        <div className="hidden items-center gap-5 md:grid md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {LEFT_POLI.map((item, idx) => (
              <DesktopPoliCard
                key={item.id}
                item={item}
                direction="left"
                delay={idx * 0.06}
                onSelect={onSelectService}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="order-first flex justify-center py-2 md:col-span-2 lg:order-none lg:col-span-4 lg:py-0"
          >
            <div className="relative w-full max-w-[235px] lg:max-w-[248px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[20px] border border-[#40A6D6]/35"
              />
              <div className="group relative aspect-[3/4] overflow-hidden rounded-[16px] bg-[#EAF4FC] shadow-[0_18px_40px_-18px_rgba(38,75,111,0.28)]">
                <img
                  src="/images/clinic-vertical.jpg"
                  alt="Resepsionis dan logo 3D asli Klinik Pratama Kata Gigi"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#102B46]/58 via-transparent to-transparent p-3">
                  <button
                    type="button"
                    onClick={() => onSelectService("Umum · Scaling & Checkup")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#102B46] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>Booking</span>
                    <ArrowRight className="h-3 w-3 text-[#40A6D6]" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-2.5 lg:col-span-4">
            {RIGHT_POLI.map((item, idx) => (
              <DesktopPoliCard
                key={item.id}
                item={item}
                direction="right"
                delay={idx * 0.06}
                onSelect={onSelectService}
              />
            ))}
          </div>
        </div>

        {/* Sleek Single-Row 4-Stat Strip on ALL Devices (4-col horizontal even on Mobile!) */}
        <div className="mt-4 grid grid-cols-4 divide-x divide-[#264B6F]/8 overflow-hidden rounded-2xl border border-[#264B6F]/10 bg-white shadow-[0_8px_22px_-16px_rgba(38,75,111,0.14)] md:mt-8">
          {COMPACT_STATS.map((stat) => (
            <InlineStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
