import { ArrowRight, Check } from "lucide-react";
import BeforeAfter from "./BeforeAfter";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { careImage, steps } from "@/data/content";

const careTips = [
  "Sikat gigi 2× sehari dengan pasta gigi berfluoride selama 2 menit.",
  "Gunakan benang gigi (dental floss) di sela gigi sebelum tidur.",
  "Lakukan scaling & pemeriksaan rutin setiap 6 bulan sekali.",
];

export default function HowItWorks() {
  return (
    <section id="alur" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <BeforeAfter />
          </Reveal>

          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Prosedur Kunjungan"
              title="Tiga tahap terstruktur dari reservasi hingga kontrol."
              desc="Seluruh alur dirancang agar efisien tanpa waktu tunggu berlebih, disertai konfirmasi jadwal dan pengingat kontrol melalui WhatsApp."
            />

            <ol className="mt-7 space-y-3">
              {steps.map((step, i) => (
                <li key={step.number}>
                  <Reveal delay={i * 60}>
                    <div className="glass-card glass-card-hover flex items-start gap-4 p-4 sm:p-5">
                      <span className="pill-3d-navy mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-bold">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-[15px] font-bold text-[#0F2233]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#526373]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={160} className="mt-6">
              <a
                href="#reservasi"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold sm:text-[13px]"
              >
                <span>Jadwalkan Pemeriksaan</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={90} className="mt-14">
          <div className="glass-card overflow-hidden p-3 sm:p-4">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="overflow-hidden bg-[#EAF2F8] lg:col-span-6">
                <img
                  src={careImage}
                  alt="Panduan perawatan gigi sehari-hari bersama KataGigi"
                  className="h-64 w-full object-cover sm:h-80"
                  loading="lazy"
                />
              </div>

              <div className="px-2 pb-3 pt-1 lg:col-span-6 lg:pr-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#40A6D6]">
                  Edukasi Pasien
                </span>
                <h3 className="mt-2 text-2xl font-bold leading-snug tracking-[-0.025em] text-[#0F2233] sm:text-3xl">
                  Panduan Menjaga Gigi Tetap Kuat &amp; Cerah
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526373]">
                  Kebiasaan kecil di rumah berpadu dengan kontrol berkala membantu
                  mencegah karang gigi dan gigi berlubang lebih dini.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {careTips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#0F2233]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#CFE4F2] bg-[#E6F4FA] text-[#264B6F]">
                        <Check className="h-3 w-3 text-[#40A6D6]" />
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
