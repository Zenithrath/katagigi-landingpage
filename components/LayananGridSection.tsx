"use client";

import { ArrowUpRight } from "lucide-react";

interface ServiceItem {
  title: string;
  note: string;
  price?: string;
  bookingLabel: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Konsultasi & Checkup",
    note: "Pemeriksaan awal dan rencana perawatan yang jelas.",
    price: "Rp 25 rb",
    bookingLabel: "Umum · Scaling & Checkup",
  },
  {
    title: "Scaling Gigi",
    note: "Bersihkan karang gigi dengan nyaman untuk gusi yang sehat.",
    price: "Rp 99 rb",
    bookingLabel: "Umum · Scaling & Checkup",
  },
  {
    title: "Penambalan Gigi",
    note: "Tambal lubang gigi dengan hasil natural dan estetik.",
    price: "Rp 200 rb",
    bookingLabel: "Konservasi · Tambal & Veneer",
  },
  {
    title: "Veneer Gigi",
    note: "Bentuk dan warna gigi lebih rapi dan ideal.",
    bookingLabel: "Konservasi · Tambal & Veneer",
  },
  {
    title: "Bleaching Gigi",
    note: "Gigi lebih cerah alami dengan prosedur yang nyaman.",
    bookingLabel: "Konservasi · Tambal & Veneer",
  },
  {
    title: "Behel Gigi",
    note: "Gigi rapi dengan kontrol rutin oleh tim ortodonsia.",
    price: "Rp 2,49 jt",
    bookingLabel: "Ortodonsia · Behel & Kontrol",
  },
  {
    title: "Cabut Gigi",
    note: "Pencabutan aman dengan anestesi dan penanganan lembut.",
    price: "Rp 150 rb",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
  },
  {
    title: "Operasi Gigi Bungsu",
    note: "Odontektomi ditangani poli bedah mulut.",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
  },
  {
    title: "Gigi Anak",
    note: "Tambal, cabut, fluor dan sealant untuk si kecil.",
    price: "Rp 100 rb",
    bookingLabel: "Pedodonsia · Gigi Anak",
  },
  {
    title: "Gigi Tiruan & Crown",
    note: "Akrilik, valplast dan crown untuk senyum kembali utuh.",
    price: "Rp 500 rb",
    bookingLabel: "Prostodonsia · Gigi Palsu & Crown",
  },
];

const STATS = [
  { value: "2", label: "Cabang" },
  { value: "6", label: "Poli" },
  { value: "80+", label: "Tindakan" },
  { value: "5.0★", label: "Google Maps" },
];

export function StatsStrip() {
  return (
    <div className="grid grid-cols-4 border-y border-[#0F2740]/12 bg-white">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`px-2 py-5 text-center sm:py-7 ${
            i > 0 ? "border-l border-[#0F2740]/12" : ""
          }`}
        >
          <p className="text-[clamp(1.25rem,5.5vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] text-[#0F2740]">
            {s.value}
          </p>
          <p className="mt-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#0F2740]/55 sm:text-[10.5px]">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AppointmentBanner({ onBook }: { onBook: () => void }) {
  return (
    <section
      aria-label="Buat appointment"
      className="relative z-20 overflow-hidden bg-[#264B6F] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#40A6D6]/25 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-end gap-6 md:grid-cols-12">
        <h2 className="text-[clamp(1.7rem,6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] md:col-span-8">
          Buat appointment lebih cepat dan mudah.
        </h2>
        <div className="md:col-span-4 md:text-right">
          <p className="text-[13px] text-white/75">
            Pilih cabang, poli dan jam. Konfirmasi lewat WhatsApp.
          </p>
          <button
            type="button"
            onClick={onBook}
            className="group mt-4 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-[#0F2740] transition-colors hover:bg-[#EAF6FD]"
          >
            <span>Buat Jadwal</span>
            <ArrowUpRight className="h-4 w-4 text-[#40A6D6] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
    <section id="layanan" className="relative z-20 bg-white">
      <StatsStrip />

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-12 items-end gap-x-3">
          <h2 className="col-span-7 text-[clamp(1.75rem,6.5vw,3.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em] text-[#0F2740]">
            Layanan
            <br />
            <span className="text-[#40A6D6]">Kami</span>
          </h2>
          <p className="col-span-5 text-[10px] font-medium uppercase leading-[1.55] tracking-[0.04em] text-[#0F2740]/60 sm:text-[11.5px]">
            Perawatan gigi lengkap. Estimasi biaya jelas sejak awal.
          </p>
        </div>

        <ul className="mt-9 grid grid-cols-1 border-l border-t border-[#0F2740]/12 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              className="border-b border-r border-[#0F2740]/12"
            >
              <button
                type="button"
                onClick={() => onSelectService(s.bookingLabel)}
                className="group flex h-full w-full cursor-pointer flex-col justify-between gap-6 p-5 text-left transition-colors duration-200 hover:bg-[#F2F9FE] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#40A6D6]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#0F2740]/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#40A6D6]" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-[#0F2740]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#0F2740]/60">
                    {s.note}
                  </p>
                  {s.price && (
                    <p className="mt-3 font-mono text-[11px] font-semibold text-[#264B6F]">
                      Mulai {s.price}
                    </p>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
