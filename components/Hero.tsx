"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, MapPin, Star } from "lucide-react";
import { smoothScrollToId } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const triggerEl = sectionRef.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      const layers = [
        { layer: "1", yPercent: 22, scale: 1.05 },
        { layer: "2", yPercent: 16, scale: 1 },
        { layer: "3", yPercent: 12, scale: 1 },
        { layer: "4", yPercent: 8, scale: 1 },
      ];

      layers.forEach(({ layer, yPercent, scale }) => {
        const targets = triggerEl.querySelectorAll(
          `[data-parallax-layer="${layer}"]`
        );
        if (targets.length) {
          tl.to(
            targets,
            {
              yPercent,
              scale,
              ease: "none",
            },
            0
          );
        }
      });
    }, triggerEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      data-parallax-layers
      aria-label="Kata Gigi — Klinik Gigi Banjarmasin dan Banjarbaru"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0D2847]"
    >
      {/* Layer 1: Art-Directed Real Kata Gigi Photos (Portrait Vertical on Mobile · Wide Landscape on Desktop) */}
      <div
        data-parallax-layer="1"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/hero-clinic.jpg" />
          <img
            src="/images/clinic-vertical.jpg"
            alt="Interior resepsionis dan ruang tunggu asli Klinik Pratama Kata Gigi Banjarmasin dan Banjarbaru"
            className="animate-hero-photo h-full w-full object-cover object-[50%_32%] select-none md:object-center"
            loading="eager"
            fetchPriority="high"
            draggable={false}
          />
        </picture>
      </div>

      {/* Layer 2: Soft Top-Left Skylight Feather Strictly Behind the Desktop Transparent Logo */}
      <div
        aria-hidden="true"
        data-parallax-layer="2"
        className="pointer-events-none absolute left-0 top-0 hidden h-[130px] w-[280px] bg-[radial-gradient(ellipse_220px_96px_at_24%_28%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.52)_54%,transparent_100%)] will-change-transform lg:block"
      />

      {/* Subtle Top-Right Shade for Desktop White Address */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[110px] w-[420px] bg-[radial-gradient(ellipse_340px_95px_at_85%_20%,rgba(7,31,58,0.45)_0%,transparent_100%)] lg:block"
      />

      {/* Refined Deep-Navy Bottom Vignette (Clean Mobile & Desktop Legibility Without Washing Center Photo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-[#081D34]/94 via-[#0B2848]/58 via-48% to-transparent md:h-[44%] md:from-[#081F38]/86 md:via-[#0C2B4D]/46"
      />

      {/* MOBILE-FIRST ELEGANT MINIMALIST HERO STAGE (< md) */}
      <div
        data-parallax-layer="3"
        className="animate-hero-rise relative z-10 w-full px-5 pb-9 pt-24 will-change-transform md:hidden"
      >
        {/* Minimal Rating + Cities Pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-md">
          <Star className="h-3 w-3 fill-[#F5B041] text-[#F5B041]" />
          <span className="font-semibold">5.0</span>
          <span className="text-white/50">·</span>
          <span className="text-white/90">Banjarmasin &amp; Loktabat</span>
        </div>

        {/* Crisp 2-Line Mobile Headline */}
        <h1 className="mt-3 text-[1.52rem] font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-[1.85rem]">
          Wujudkan Senyum Sehat
          <span className="block text-[#D8EFFD]">yang Selalu Anda Impikan</span>
        </h1>

        <p className="mt-2 text-[12.5px] leading-snug text-white/82">
          Sehat tidak harus mahal · Sen–Sab 09.00–21.00
        </p>

        {/* Thumb-First Mobile Action Row */}
        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => smoothScrollToId("reservasi")}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-[13.5px] font-semibold text-[#102B46] shadow-[0_12px_28px_rgba(6,24,46,0.32)] transition-transform active:scale-[0.98]"
          >
            <span>Reservasi Jadwal</span>
            <ArrowRight className="h-4 w-4 text-[#40A6D6]" />
          </button>

          <button
            type="button"
            onClick={() => smoothScrollToId("layanan")}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Layanan
          </button>
        </div>
      </div>

      {/* DESKTOP ARCHITECTURAL EDITORIAL STAGE (md+) */}
      <div className="relative z-10 hidden w-full px-9 pb-10 pt-24 md:block lg:px-11 lg:pb-11">
        <div className="flex items-end justify-between gap-10">
          <div
            data-parallax-layer="3"
            className="animate-hero-rise max-w-[780px] will-change-transform"
          >
            <p className="sr-only">Kata Gigi — Klinik Gigi Banjarmasin dan Banjarbaru</p>
            <div
              role="heading"
              aria-level={1}
              className="text-[clamp(2.1rem,3.4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-[0_2px_20px_rgba(6,24,46,0.45)]"
            >
              <span className="block whitespace-nowrap">
                Wujudkan Senyum Sehat
              </span>
              <span className="block whitespace-nowrap text-[#D9F0FD]">
                yang Selalu Anda Impikan
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <div
                className="flex items-center gap-0.5 text-[#F5B041]"
                aria-label="Rating 5.0 dari 5 bintang di Google Maps"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-[12.5px] font-semibold text-white">
                5.0/5
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-white/30"
              />
              <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium tracking-[-0.005em] text-white/90">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7AD0F5]" />
                <span>
                  Banjarmasin &amp; Loktabat Banjarbaru · Senin–Sabtu 09.00–21.00
                </span>
              </p>
            </div>
          </div>

          <div
            data-parallax-layer="4"
            className="animate-hero-rise-delay flex max-w-[345px] flex-col items-end gap-2.5 pb-1 text-right will-change-transform"
          >
            <p className="text-[14px] font-medium leading-[1.58] text-white/90 drop-shadow-[0_1px_12px_rgba(6,24,46,0.45)]">
              Sehat tidak harus mahal — perawatan gigi nyaman di Alalak Utara
              Banjarmasin &amp; Jl. STM Loktabat Banjarbaru.
            </p>
            <button
              type="button"
              onClick={() => smoothScrollToId("layanan")}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#9EDDF9] transition-colors hover:text-white"
            >
              <span>Lihat layanan</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
