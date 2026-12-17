import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { branches, site, waLink } from "@/data/content";

export default function Cabang() {
  const main = branches.find((b) => b.main) ?? branches[0];
  const others = branches.filter((b) => b !== main);

  return (
    <section id="lokasi" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow="Lokasi & Cabang"
          title="Empat cabang dengan standar klinis dan tarif seragam."
          desc="Kunjungi cabang utama kami di Jl. Sei Andai Banjarmasin atau pilih cabang terdekat di Kayu Tangi, Banjarbaru, dan Martapura."
        />

        <Reveal className="mt-10">
          <div className="glass-card grid overflow-hidden p-2.5 lg:grid-cols-12">
            <div className="relative min-h-[21rem] overflow-hidden bg-[#EAF2F8] lg:col-span-7">
              <iframe
                title="Peta lokasi KataGigi Sei Andai Banjarmasin"
                src={site.mapsEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="glass-pill pointer-events-none absolute left-3 top-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F2233]">
                Cabang Utama · Sei Andai
              </span>
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#40A6D6]">
                  Klinik Pusat
                </span>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0F2233]">
                  {main.name}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#526373]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#264B6F]" />
                  <span>{main.address}</span>
                </p>

                <div className="mt-5 space-y-2.5 border-t border-[#DDE5EC] pt-5 text-xs text-[#526373]">
                  <p className="flex items-center gap-2.5 font-mono text-[#0F2233]">
                    <Clock className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                    <span>{main.hours} · Senin–Sabtu</span>
                  </p>
                  <a
                    href={site.phoneHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 font-mono transition-colors hover:text-[#0F2233]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                    <span>{site.phone}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#0F2233]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                    <span>{site.email}</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Petunjuk Arah</span>
                </a>
                <a
                  href={waLink(
                    "Halo Admin KataGigi, saya ingin menanyakan jadwal cabang Sei Andai."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#264B6F]" />
                  <span>Hubungi Cabang</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((b, idx) => (
              <div
                key={b.name}
                className="glass-card glass-card-hover flex flex-col justify-between p-5"
              >
                <div>
                  <span className="pill-3d-navy inline-flex px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                    Cabang 0{idx + 2}
                  </span>
                  <h4 className="mt-3 text-[15px] font-bold text-[#0F2233]">
                    {b.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526373]">
                    {b.address}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E2E8EE] pt-3 font-mono text-[11px] font-medium text-[#264B6F]">
                  {b.hours}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
