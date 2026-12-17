"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MapPin, Star } from "lucide-react";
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
        { layer: "1", yPercent: 24, scale: 1.06 },
        { layer: "2", yPercent: 16, scale: 1 },
        { layer: "3", yPercent: 14, scale: 1 },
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

  const handleScrollDown = () => {
    smoothScrollToId("layanan");
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      data-parallax-layers
      aria-label="Kata Gigi — Klinik Gigi Banjarmasin dan Banjarbaru"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0D2847]"
    >
      {/* Layer 1: Authentic Owner-Uploaded Kata Gigi Interior Photo (Zero AI Slop) */}
      <div
        data-parallax-layer="1"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-clinic.jpg"
          alt="Interior resepsionis dan ruang tunggu asli Klinik Pratama Kata Gigi"
          className="animate-hero-photo h-full w-full object-cover object-center select-none"
          loading="eager"
          fetchPriority="high"
          draggable={false}
        />
      </div>

      {/* Layer 2: Soft Top-Left Skylight Feather Strictly Behind the Transparent Kata Gigi Logo */}
      <div
        aria-hidden="true"
        data-parallax-layer="2"
        className="pointer-events-none absolute left-0 top-0 hidden h-[130px] w-[280px] bg-[radial-gradient(ellipse_220px_96px_at_24%_28%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.52)_54%,transparent_100%)] will-change-transform lg:block"
      />

      {/* Subtle Top-Right Navy Shade for White Address Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[110px] w-[420px] bg-[radial-gradient(ellipse_340px_95px_at_85%_20%,rgba(7,31,58,0.45)_0%,transparent_100%)] lg:block"
      />

      {/* Refined Deep-Navy Bottom Vignette Strictly on Lower Floor (Leaves Illuminated Kata Gigi Wall & Lounge Crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#081F38]/86 via-[#0C2B4D]/46 via-44% to-transparent"
      />

      {/* Bottom Editorial Stage (Parallax Foreground Layers 3 & 4) */}
      <div className="relative z-10 w-full px-5 pb-7 pt-24 sm:px-9 sm:pb-10 lg:px-11 lg:pb-11">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10">
          {/* Layer 3: Crisp 2-Line White Headline + Real 5.0 Google Rating & Branch Hours */}
          <div
            data-parallax-layer="3"
            className="animate-hero-rise max-w-[780px] will-change-transform"
          >
            <h1 className="text-[clamp(1.65rem,3.4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-[0_2px_20px_rgba(6,24,46,0.45)]">
              <span className="block sm:whitespace-nowrap">
                Wujudkan Senyum Sehat
              </span>
              <span className="block sm:whitespace-nowrap text-[#D9F0FD]">
                yang Selalu Anda Impikan
              </span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:mt-5">
              <div
                className="flex items-center gap-0.5 text-[#F5B041]"
                aria-label="Rating 5.0 dari 5 bintang di Google Maps"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-[12.5px] font-semibold text-white">
                5.0/5
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-white/30 sm:inline-block"
              />
              <p className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[-0.005em] text-white/90 sm:text-[12.5px]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7AD0F5]" />
                <span>
                  Banjarmasin &amp; Loktabat Banjarbaru · Senin–Sabtu 09.00–21.00
                </span>
              </p>
            </div>
          </div>

          {/* Layer 4: Crisp Editorial Subcopy + Scroll Cue */}
          <div
            data-parallax-layer="4"
            className="animate-hero-rise-delay flex max-w-[345px] flex-col items-start gap-2.5 md:items-end md:pb-1 md:text-right will-change-transform"
          >
            <p className="text-[13px] font-medium leading-[1.58] text-white/90 drop-shadow-[0_1px_12px_rgba(6,24,46,0.45)] sm:text-[14px]">
              Sehat tidak harus mahal — perawatan gigi nyaman di Alalak Utara
              Banjarmasin &amp; Jl. STM Loktabat Banjarbaru.
            </p>
            <button
              type="button"
              onClick={handleScrollDown}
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
