"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { bookingOptions, site, waLink } from "@/data/content";

export default function CtaBooking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState(bookingOptions[0]);
  const [date, setDate] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Halo Admin KataGigi, saya ingin reservasi jadwal periksa untuk tanggal ${date || "[Tanggal]"}.`,
      "",
      `Nama: ${name || "-"}`,
      `No. WhatsApp: ${phone || "-"}`,
      `Kebutuhan: ${need}`,
      "",
      "Mohon konfirmasi slot jadwal yang tersedia. Terima kasih.",
    ].join("\n");

    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="reservasi" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden border border-white/15 bg-[radial-gradient(circle_at_15%_20%,#264b6f_0%,#122940_48%,#091828_100%)] p-6 text-white shadow-[0_24px_60px_-20px_rgba(10,30,51,0.5)] sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 bg-[#40A6D6]/20 blur-3xl"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <SectionHeading
                  align="left"
                  tone="dark"
                  eyebrow="Reservasi Jadwal"
                  title="Jadwalkan kunjungan Anda tanpa antre di klinik."
                  desc="Konsultasi dan rencana perawatan awal gratis bagi pasien baru. Isi formulir singkat di samping untuk langsung terhubung ke WhatsApp resepsionis."
                />

                <ul className="mt-7 space-y-3 border-t border-white/15 pt-6">
                  {[
                    "Slot waktu terjadwal sehingga tidak menunggu lama",
                    "Penjelasan diagnosis & estimasi biaya sebelum tindakan",
                    "Pengingat jadwal periksa & kontrol melalui WhatsApp",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-white/85"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#65B8D6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-white/15 pt-5 font-mono text-xs text-white/75">
                  <a
                    href={site.phoneHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-white transition-colors hover:text-[#7CCCEB]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#65B8D6]" />
                    <span>{site.phone}</span>
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#65B8D6]" />
                    <span>{site.hoursShort} WITA</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={submit}
                  className="border border-white/80 bg-white/95 p-6 text-[#0F2233] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45),inset_0_1px_0_#ffffff] backdrop-blur-xl sm:p-7"
                >
                  <div className="border-b border-[#E2E8EE] pb-4">
                    <h3 className="text-base font-bold tracking-tight text-[#0F2233]">
                      Formulir Reservasi Cepat
                    </h3>
                    <p className="mt-1 text-xs text-[#526373]">
                      Data di bawah diteruskan langsung ke WhatsApp resmi KataGigi.
                    </p>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="nama"
                        className="block text-xs font-semibold text-[#0F2233]"
                      >
                        Nama lengkap
                      </label>
                      <input
                        id="nama"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        autoComplete="name"
                        placeholder="cth. Putri Anjani"
                        className="mt-1.5 w-full border border-[#CFD9E2] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2233] outline-none transition placeholder:text-slate-400 focus:border-[#264B6F] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="telepon"
                        className="block text-xs font-semibold text-[#0F2233]"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="telepon"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        autoComplete="tel"
                        placeholder="0812 3456 7890"
                        className="mt-1.5 w-full border border-[#CFD9E2] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm text-[#0F2233] outline-none transition placeholder:font-sans placeholder:text-slate-400 focus:border-[#264B6F] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="tanggal"
                        className="block text-xs font-semibold text-[#0F2233]"
                      >
                        Tanggal kunjungan
                      </label>
                      <input
                        id="tanggal"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="mt-1.5 w-full border border-[#CFD9E2] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm text-[#0F2233] outline-none transition focus:border-[#264B6F] focus:bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="kebutuhan"
                        className="block text-xs font-semibold text-[#0F2233]"
                      >
                        Kebutuhan layanan
                      </label>
                      <select
                        id="kebutuhan"
                        value={need}
                        onChange={(e) => setNeed(e.target.value)}
                        className="mt-1.5 w-full border border-[#CFD9E2] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0F2233] outline-none transition focus:border-[#264B6F] focus:bg-white"
                      >
                        {bookingOptions.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold sm:text-[13px]"
                  >
                    <span>Kirim Reservasi ke WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {sent && (
                    <p
                      role="status"
                      className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#264B6F]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                      <span>WhatsApp terbuka. Silakan kirim pesan yang telah disiapkan.</span>
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
