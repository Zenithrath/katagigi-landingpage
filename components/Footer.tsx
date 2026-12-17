import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { clinicImage, services, site } from "@/data/content";

const footerLinks = [
  { label: "Standar Klinik", href: "#mengapa" },
  { label: "Layanan & Tarif", href: "#layanan" },
  { label: "Prosedur Kunjungan", href: "#alur" },
  { label: "Tim Medis", href: "#dokter" },
  { label: "Ulasan Pasien", href: "#testimoni" },
  { label: "Lokasi Cabang", href: "#lokasi" },
  { label: "Informasi Pasien (FAQ)", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="mt-6 text-[#0F2233]">
      {/* Closing Visual Strip */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card overflow-hidden p-2">
          <div className="relative h-52 overflow-hidden sm:h-64">
            <img
              src={clinicImage}
              alt="Klinik Gigi KataGigi Banjarmasin"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F2233]/75 via-[#0F2233]/35 to-transparent"
            />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-6 sm:p-10">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#7CCCEB]">
                {site.tagline}
              </span>
              <p className="mt-2 max-w-md text-xl font-bold leading-snug text-white sm:text-2xl">
                Senyum sehat dan percaya diri bersama tim dokter KataGigi.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-[#DDE5EC] bg-white/75 pt-12 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 border-b border-[#DDE5EC] pb-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.1fr]">
            <div>
              <a
                href="#beranda"
                aria-label="KataGigi — kembali ke beranda"
                className="inline-block"
              >
                <img
                  src="/logo.svg"
                  alt="KataGigi"
                  width={74}
                  height={52}
                  className="h-11 w-auto"
                />
              </a>
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#526373]">
                Klinik gigi umum dan spesialis di Kalimantan Selatan dengan
                standar sterilisasi medis dan rincian biaya yang transparan.
              </p>
            </div>

            <nav aria-label="Navigasi footer">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#264B6F]">
                Navigasi
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#526373]">
                {footerLinks.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className="transition-colors hover:text-[#0F2233]"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Layanan footer">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#264B6F]">
                Layanan Klinis
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#526373]">
                {services.map((s) => (
                  <li key={s.code}>
                    <a
                      href="#layanan"
                      className="transition-colors hover:text-[#0F2233]"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#264B6F]">
                Klinik Utama
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#526373]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#40A6D6]" />
                  <span>{site.address}</span>
                </li>
                <li className="flex items-start gap-2.5 font-mono text-xs">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#40A6D6]" />
                  <span>{site.hours}</span>
                </li>
                <li>
                  <a
                    href={site.phoneHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 font-mono text-xs transition-colors hover:text-[#0F2233]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                    <span>{site.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#0F2233]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#40A6D6]" />
                    <span>{site.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 pt-6 text-xs text-[#526373] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {site.name}. Seluruh hak cipta dilindungi.</p>
            <p className="font-mono text-[11px]">
              {site.tagline} · {site.city}
            </p>
          </div>

          <div className="overflow-hidden pb-20 pt-4 lg:pb-6">
            <p
              aria-hidden="true"
              className="select-none text-[clamp(3.25rem,12vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-[#0F2233]/90"
            >
              KataGigi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
