"use client";

import { createRef, useMemo, type RefObject } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Baby,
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

const POLI_VISUAL: Record<
  string,
  { image: string; position: string; alt: string; paths: string[] }
> = {
  umum: {
    image: "/images/clinic-vertical.jpg",
    position: "50% 30%",
    alt: "Resepsionis Poli Umum dan Scaling Klinik Kata Gigi",
    paths: [
      "M30 22 C30 10 46 8 60 16 C74 8 90 10 90 22 C90 40 82 52 78 70 C75 76 70 74 68 66 C66 56 64 50 60 50 C56 50 54 56 52 66 C50 74 45 76 42 70 C38 52 30 40 30 22 Z",
      "M100 14 L104 22 L112 24 L104 28 L100 36 L96 28 L88 24 L96 22 Z",
    ],
  },
  konservasi: {
    image: "/images/clinic-brand-wall.jpg",
    position: "50% 50%",
    alt: "Interior estetik Poli Konservasi Kata Gigi",
    paths: [
      "M30 22 C30 10 46 8 60 16 C74 8 90 10 90 22 C90 40 82 52 78 70 C75 76 70 74 68 66 C66 56 64 50 60 50 C56 50 54 56 52 66 C50 74 45 76 42 70 C38 52 30 40 30 22 Z",
      "M48 24 L60 36 L72 24",
      "M48 30 C54 26 66 26 72 30",
    ],
  },
  ortodonsia: {
    image: "/images/hero-clinic.jpg",
    position: "56% 48%",
    alt: "Ruang pelayanan Poli Ortodonsia dan Behel Kata Gigi",
    paths: [
      "M12 42 C30 28 90 28 108 42",
      "M20 44 L20 56 L32 56 L32 44",
      "M44 38 L44 52 L58 52 L58 38",
      "M70 38 L70 52 L84 52 L84 38",
      "M96 44 L96 56 L108 56 L108 44",
    ],
  },
  "bedah-mulut": {
    image: "/images/clinic-lounge.jpg",
    position: "50% 45%",
    alt: "Ruang tunggu tenang Poli Bedah Mulut Kata Gigi",
    paths: [
      "M30 36 C30 24 46 22 60 30 C74 22 90 24 90 36 C90 52 82 62 78 76 C75 80 70 78 68 72 C66 64 64 60 60 60 C56 60 54 64 52 72 C50 78 45 80 42 76 C38 62 30 52 30 36 Z",
      "M60 4 L60 18",
      "M52 10 L60 18 L68 10",
    ],
  },
  pedodonsia: {
    image: "/images/hero-clinic.jpg",
    position: "36% 52%",
    alt: "Suasana klinik ramah anak Poli Pedodonsia Kata Gigi",
    paths: [
      "M40 30 C40 20 50 18 60 24 C70 18 80 20 80 30 C80 42 75 50 72 62 C70 67 66 65 65 60 C64 54 62 52 60 52 C58 52 56 54 55 60 C54 65 50 67 48 62 C45 50 40 42 40 30 Z",
      "M96 14 L99 21 L107 22 L101 27 L103 35 L96 31 L89 35 L91 27 L85 22 L93 21 Z",
    ],
  },
  prostodonsia: {
    image: "/images/clinic-vertical.jpg",
    position: "50% 44%",
    alt: "Area konsultasi Poli Prostodonsia Kata Gigi",
    paths: [
      "M14 30 C34 56 86 56 106 30",
      "M22 34 L22 46 L34 46 L34 38",
      "M42 42 L42 54 L54 54 L54 44",
      "M66 44 L66 54 L78 54 L78 42",
      "M86 38 L86 46 L98 46 L98 34",
    ],
  },
};

function ServicePanel({
  item,
  index,
  total,
  selfRef,
  nextRef,
  onSelect,
}: {
  item: PoliService;
  index: number;
  total: number;
  selfRef: RefObject<HTMLDivElement | null>;
  nextRef: RefObject<HTMLDivElement | null> | null;
  onSelect: (label: string) => void;
}) {
  const visual = POLI_VISUAL[item.id];
  const chips = item.highlights.split(" · ");

  const { scrollYProgress } = useScroll({
    target: nextRef ?? selfRef,
    offset: ["start end", "start start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], nextRef ? [1, 0.92] : [1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], nextRef ? [1, 0.35] : [1, 1]);

  return (
    <div
      ref={selfRef}
      className="sticky top-0 h-[100svh] w-full overflow-hidden"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, opacity }}
        className="relative mx-auto flex h-full w-full origin-top flex-col bg-white md:grid md:grid-cols-12"
      >
        {/* Photo with film grain */}
        <figure className="relative h-[36svh] shrink-0 overflow-hidden bg-[#EAF4FC] md:order-2 md:col-span-6 md:h-full">
          <img
            src={visual.image}
            alt={visual.alt}
            style={{ objectPosition: visual.position }}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className="svc-grain pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r md:from-white md:via-transparent"
          />
        </figure>

        {/* Content */}
        <div className="relative flex flex-1 flex-col justify-between px-5 pb-8 pt-5 md:order-1 md:col-span-6 md:px-12 md:pb-14 md:pt-28 lg:px-16">
          <div className="flex items-baseline justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="text-[#4B6985]">{item.price}</span>
          </div>

          <div>
            <svg
              viewBox="0 0 120 80"
              aria-hidden="true"
              className="svc-draw mb-3 h-14 w-auto text-[#264B6F] md:mb-5 md:h-24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {visual.paths.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
              ))}
            </svg>

            <h3 className="text-[clamp(2rem,9vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#0F2740]">
              {item.title}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-1.5 md:mt-6">
              {chips.map((chip, i) => (
                <li
                  key={chip}
                  className="svc-chip rounded-full border px-3 py-1 text-[11.5px] font-medium md:text-[12.5px]"
                  style={{ animationDelay: `${i * 1.4}s` }}
                >
                  {chip}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelect(item.bookingLabel)}
              className="group mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#264B6F] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1B3A58] md:mt-7"
            >
              <span>Booking poli ini</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#7AD0F5] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function LayananSection({
  onSelectService,
}: {
  onSelectService: (bookingLabel: string) => void;
}) {
  const refs = useMemo(
    () => ALL_POLI.map(() => createRef<HTMLDivElement>()),
    []
  );

  return (
    <section
      id="layanan"
      aria-label="Layanan dan poli Kata Gigi"
      className="relative z-20 bg-white"
    >
      <h2 className="sr-only">Layanan: 6 poli, 80+ tindakan</h2>
      {ALL_POLI.map((item, i) => (
        <ServicePanel
          key={item.id}
          item={item}
          index={i}
          total={ALL_POLI.length}
          selfRef={refs[i]}
          nextRef={refs[i + 1] ?? null}
          onSelect={onSelectService}
        />
      ))}
    </section>
  );
}
