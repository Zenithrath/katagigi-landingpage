import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { doctors, waLink } from "@/data/content";

export default function Dokter() {
  return (
    <section id="dokter" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Tim Medis"
            title="Ditangani dokter gigi umum dan spesialis berpengalaman."
            desc="Setiap dokter berpraktik dengan surat tanda registrasi resmi dan jadwal tetap yang dapat Anda pilih saat reservasi."
          />

          <a
            href={waLink(
              "Halo Admin KataGigi, saya ingin menanyakan jadwal praktik dokter minggu ini."
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex w-fit items-center gap-2 px-4 py-2.5 text-xs font-semibold"
          >
            <span>Tanya Jadwal Praktik</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#40A6D6]" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal key={d.name} delay={(i % 4) * 60}>
              <a
                href={waLink(
                  `Halo Admin KataGigi, saya ingin reservasi jadwal periksa dengan ${d.name}. Mohon info ketersediaan jadwalnya.`
                )}
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden p-2.5"
              >
                <div className="relative overflow-hidden bg-[#EAF2F8]">
                  <img
                    src={d.photo}
                    alt={`${d.name} — ${d.role}`}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="glass-pill absolute bottom-2.5 left-2.5 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F2233]">
                    {d.schedule}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-3.5">
                  <div>
                    <p className="text-[11.5px] font-semibold text-[#40A6D6]">{d.role}</p>
                    <h3 className="mt-1 text-[15px] font-bold tracking-tight text-[#0F2233]">
                      {d.name}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E2E8EE] pt-3 text-xs">
                    <span className="font-mono text-[11px] text-[#526373]">
                      Pilih Dokter
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#264B6F] group-hover:text-[#0F2233]">
                      <span>Jadwalkan</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#40A6D6]" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
