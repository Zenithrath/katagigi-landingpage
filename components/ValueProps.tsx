import Reveal from "./Reveal";
import { aboutCollage, valueProps } from "@/data/content";

export default function ValueProps() {
  return (
    <section id="mengapa" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#264B6F]">
            <span aria-hidden="true" className="h-px w-6 bg-[#40A6D6]" />
            Standar Klinik
          </span>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0F2233] sm:text-4xl lg:text-[2.75rem]">
            Terinspirasi Kenyamanan,
            <span className="block font-semibold text-[#264B6F]">
              Didukung Presisi Medis.
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={60} className="lg:col-span-5">
            <div className="glass-card p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-[#526373] sm:text-[15px]">
                Kami membangun KataGigi agar kunjungan ke dokter gigi terasa terukur dan
                bebas cemas — mulai dari penjadwalan tepat waktu, instrumen steril
                berstandar medis, hingga penjelasan rencana tindakan serta estimasi biaya
                secara terbuka.
              </p>
              <div className="mt-5 flex items-center gap-4 border-t border-[#E2E8EE] pt-4 font-mono text-xs text-[#264B6F]">
                <span>98% Kepuasan Pasien</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">•</span>
                <span>Sterilisasi Klinis</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110} className="lg:col-span-7">
            <div className="grid items-end gap-4 sm:grid-cols-12">
              <figure className="glass-card glass-card-hover overflow-hidden p-2 sm:col-span-5 sm:-translate-y-6">
                <img
                  src={aboutCollage.left}
                  alt="Instrumen pemeriksaan gigi steril berstandar klinik"
                  className="h-44 w-full object-cover sm:h-48"
                  loading="lazy"
                />
                <figcaption className="px-2.5 pb-1.5 pt-2.5 text-[11.5px] font-medium text-[#526373]">
                  Sterilisasi instrumen medis di setiap sesi
                </figcaption>
              </figure>

              <figure className="glass-card glass-card-hover overflow-hidden p-2 sm:col-span-7">
                <img
                  src={aboutCollage.right}
                  alt="Konsultasi dua arah bersama dokter gigi KataGigi"
                  className="h-56 w-full object-cover sm:h-64"
                  loading="lazy"
                />
                <figcaption className="px-2.5 pb-1.5 pt-2.5 text-[11.5px] font-medium text-[#526373]">
                  Konsultasi dua arah dengan penjelasan diagnosis yang mudah dipahami
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        {/* 4 Sharp Glassmorphic Pillars */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 55}>
              <article className="glass-card glass-card-hover flex h-full flex-col justify-between p-5">
                <div>
                  <span className="pill-3d-navy inline-flex h-8 w-8 items-center justify-center font-mono text-xs font-bold">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-bold tracking-tight text-[#0F2233]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#526373]">
                    {v.desc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
