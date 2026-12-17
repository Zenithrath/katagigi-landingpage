"use client";

import {
  ArrowRight,
  Baby,
  CalendarCheck2,
  Crown,
  Scissors,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  SunMedium,
  Wand2,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  title: string;
  note: string;
  price: string;
  bookingLabel: string;
  icon: LucideIcon;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Scaling & Checkup",
    note: "Pembersihan karang gigi & pemeriksaan awal yang menyeluruh.",
    price: "Mulai Rp 99 rb",
    bookingLabel: "Umum · Scaling & Checkup",
    icon: Sparkles,
  },
  {
    title: "Penambalan Gigi",
    note: "Tambal lubang gigi GIC & komposit dengan warna natural.",
    price: "Mulai Rp 200 rb",
    bookingLabel: "Konservasi · Tambal & Veneer",
    icon: ShieldCheck,
  },
  {
    title: "Veneer Gigi",
    note: "Rapikan bentuk dan warna gigi agar senyum lebih proporsional.",
    price: "Mulai Rp 400 rb",
    bookingLabel: "Konservasi · Tambal & Veneer",
    icon: Wand2,
  },
  {
    title: "Bleaching Gigi",
    note: "Cerah alami dalam kunjungan nyaman dengan bahan aman.",
    price: "Mulai Rp 599 rb",
    bookingLabel: "Konservasi · Tambal & Veneer",
    icon: SunMedium,
  },
  {
    title: "Behel & Ortodonsia",
    note: "Rapikan susunan gigi lengkap dengan kontrol rutin & retainer.",
    price: "Mulai Rp 150 rb",
    bookingLabel: "Ortodonsia · Behel & Kontrol",
    icon: Smile,
  },
  {
    title: "Cabut Gigi",
    note: "Pencabutan aman dengan anestesi modern dan pendekatan lembut.",
    price: "Mulai Rp 150 rb",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
    icon: Stethoscope,
  },
  {
    title: "Operasi Gigi Bungsu",
    note: "Penanganan odontektomi gigi impaksi oleh tim bedah mulut.",
    price: "Mulai Rp 1,25 jt",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
    icon: Scissors,
  },
  {
    title: "Perawatan Gigi Anak",
    note: "Tambal, cabut susu, fluor & sealant dengan pendekatan ramah anak.",
    price: "Mulai Rp 100 rb",
    bookingLabel: "Pedodonsia · Gigi Anak",
    icon: Baby,
  },
  {
    title: "Gigi Tiruan & Crown",
    note: "Gigi palsu akrilik, valplast & mahkota untuk fungsi kunyah optimal.",
    price: "Mulai Rp 500 rb",
    bookingLabel: "Prostodonsia · Gigi Palsu & Crown",
    icon: Crown,
  },
];

const STATS = [
  { value: "2", suffix: "", label: "Cabang" },
  { value: "6", suffix: "", label: "Poli" },
  { value: "80", suffix: "+", label: "Tindakan" },
  { value: "5.0", suffix: "★", label: "Google Maps" },
];

export function StatsStrip() {
  return (
    <div className="grid grid-cols-4 divide-x divide-[#264B6F]/10 overflow-hidden rounded-2xl border border-[#264B6F]/10 bg-white shadow-[0_10px_28px_-18px_rgba(38,75,111,0.16)]">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center justify-center px-2 py-3 text-center sm:px-4 sm:py-4"
        >
          <p className="flex items-baseline text-[17px] font-bold tracking-tight text-[#102B46] sm:text-[23px]">
            <span>{stat.value}</span>
            {stat.suffix && (
              <span className="ml-0.5 text-[12px] font-semibold text-[#40A6D6] sm:text-[14px]">
                {stat.suffix}
              </span>
            )}
          </p>
          <p className="mt-0.5 text-[10.5px] font-medium text-[#5A7892] sm:text-[11.5px]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AppointmentBanner({ onBook }: { onBook: () => void }) {
  return (
    <section
      aria-label="Buat appointment Kata Gigi"
      className="relative z-20 bg-white px-4 pb-8 pt-1 sm:px-8 sm:pb-12 lg:px-10"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[22px] border border-[#40A6D6]/30 bg-gradient-to-br from-[#133252] via-[#1F4469] to-[#264B6F] p-5 text-white shadow-[0_20px_50px_-24px_rgba(19,47,74,0.38)] sm:rounded-[26px] sm:p-8">
        {/* Matching Sky-Blue Glow Beam (Unified with FooterSection) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7AD0F5] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-60 w-60 rounded-full bg-[#40A6D6]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-8 h-48 w-64 rounded-full bg-[#40A6D6]/14 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9EDDF9] backdrop-blur-sm">
              <CalendarCheck2 className="h-3 w-3" />
              <span>Reservasi Online · Tanpa Antre</span>
            </span>
            <h2 className="mt-3 text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.025em] text-white sm:text-[clamp(1.45rem,2.4vw,1.9rem)]">
              Buat Appointment Lebih Cepat dan Mudah
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/78 sm:text-[13.5px]">
              Pilih cabang, poli &amp; jam praktik WITA sesuai waktumu. Konfirmasi
              langsung bersama admin WhatsApp Kata Gigi.
            </p>
          </div>

          <button
            type="button"
            onClick={onBook}
            className="group inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-[13px] font-semibold text-[#102B46] shadow-[0_12px_26px_rgba(6,24,46,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFF8FE] md:w-auto"
          >
            <span>Buat Jadwal</span>
            <ArrowRight className="h-4 w-4 text-[#40A6D6] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function LayananGridSection({
  onSelectService,
}: {
  onSelectService: (bookingLabel: string) => void;
}) {
  return (
    <section
      id="layanan"
      className="relative z-20 -mt-5 overflow-hidden rounded-t-[24px] bg-gradient-to-b from-[#F5FAFE] via-white to-[#F5FAFE] px-4 py-10 text-[#102B46] shadow-[0_-18px_42px_rgba(19,47,74,0.08)] sm:rounded-t-[32px] sm:px-8 sm:py-14 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Trust Counter Strip (Unified Rounded Card) */}
        <StatsStrip />

        {/* Section Header (Exact Same Rhythm as Cabang & Reservasi) */}
        <div className="mt-8 flex items-baseline justify-between gap-2 sm:mt-11">
          <div>
            <h2 className="text-[1.35rem] font-semibold tracking-[-0.03em] text-[#102B46] sm:text-[clamp(1.4rem,2.2vw,1.85rem)]">
              Layanan Kami
            </h2>
            <p className="mt-1 text-[12.5px] text-[#587691] sm:text-[13.5px]">
              Perawatan gigi lengkap dengan estimasi biaya jelas sejak awal.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#40A6D6]">
            6 Poli · 80+ Tindakan
          </span>
        </div>

        {/* Unified Rounded Card Grid (1-col mobile, 2-col tablet, balanced 3x3 desktop) */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.title}
                type="button"
                onClick={() => onSelectService(service.bookingLabel)}
                className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-[#264B6F]/10 bg-white p-4 text-left shadow-[0_12px_30px_-22px_rgba(38,75,111,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#40A6D6]/50 hover:shadow-[0_16px_34px_-20px_rgba(64,166,214,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40A6D6] sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FD] text-[#264B6F] transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-[#40A6D6] group-hover:to-[#264B6F] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-[#F2F9FE] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#264B6F] ring-1 ring-[#40A6D6]/20">
                      {service.price}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[14.5px] font-semibold tracking-[-0.015em] text-[#102B46]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#587691]">
                    {service.note}
                  </p>
                </div>

                <span className="mt-3.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#264B6F] transition-colors group-hover:text-[#40A6D6]">
                  <span>Pilih layanan</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
