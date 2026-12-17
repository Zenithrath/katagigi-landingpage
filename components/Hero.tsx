"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MapPin, Star } from "lucide-react";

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
        { layer: "1", yPercent: 28, scale: 1.07 },
        { layer: "2", yPercent: 18, scale: 1 },
        { layer: "3", yPercent: 16, scale: 1 },
        { layer: "4", yPercent: 10, scale: 1 },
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
    document.getElementById("layanan")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      data-parallax-layers
      aria-label="Kata Gigi — Klinik Gigi Banjarmasin dan Banjarbaru"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#EAF3FA]"
    >
      {/* Layer 1: Full-Bleed Crisp Light-Blue & Pure-White Dental Suite (Deepest Parallax Layer) */}
      <div
        data-parallax-layer="1"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-clinic.jpg"
          alt="Ruang perawatan klinik gigi Kata Gigi bernuansa putih dan biru muda yang tenang dan estetik"
          className="animate-hero-photo h-full w-full object-cover object-center select-none"
          loading="eager"
          fetchPriority="high"
          draggable={false}
        />
      </div>

      {/* Layer 2: Minimal Corner Skylight Feather Strictly Behind the Top-Left Transparent Logo */}
      <div
        aria-hidden="true"
        data-parallax-layer="2"
        className="pointer-events-none absolute left-0 top-0 hidden h-[120px] w-[260px] bg-[radial-gradient(ellipse_200px_90px_at_24%_28%,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.45)_52%,transparent_100%)] will-change-transform lg:block"
      />

      {/* Ultra-Light Grounding Tint at Bottom Edge Only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#DCECF8]/40 via-[#EAF4FC]/14 to-transparent"
      />

      {/* Bottom Editorial Stage (Parallax Foreground Layers 3 & 4) */}
      <div className="relative z-10 w-full px-5 pb-6 pt-24 sm:px-9 sm:pb-9 lg:px-11 lg:pb-11">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10">
          {/* Layer 3: Crisp 2-Line Headline + Clean Star & Branch Info */}
          <div
            data-parallax-layer="3"
            className="animate-hero-rise max-w-[780px] will-change-transform"
          >
            <h1 className="text-[clamp(1.65rem,3.4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#102B46] drop-shadow-[0_1px_14px_rgba(255,255,255,0.65)]">
              <span className="block sm:whitespace-nowrap">
                Wujudkan Senyum Sehat
              </span>
              <span className="block sm:whitespace-nowrap text-[#264B6F]">
                yang Selalu Anda Impikan
              </span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:mt-5">
              <div
                className="flex items-center gap-0.5 text-[#40A6D6]"
                aria-label="Klinik gigi terpercaya di Banjarmasin dan Banjarbaru"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-[#264B6F]/25 sm:inline-block"
              />
              <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium tracking-[-0.005em] text-[#1D3F5F] sm:text-[13px]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#40A6D6]" />
                <span>
                  Banjarmasin &amp; Loktabat Banjarbaru · Senin–Sabtu 09.00–21.00
                </span>
              </p>
            </div>
          </div>

          {/* Layer 4: Restrained Editorial Subcopy + Subtle Scroll Cue */}
          <div
            data-parallax-layer="4"
            className="animate-hero-rise-delay flex max-w-[355px] flex-col items-start gap-3 md:items-end md:pb-1 md:text-right will-change-transform"
          >
            <p className="text-[13.5px] font-medium leading-[1.58] text-[#1E4161] drop-shadow-[0_1px_10px_rgba(255,255,255,0.65)] sm:text-[14.5px]">
              Sehat tidak harus mahal — perawatan gigi estetik dan nyaman di
              Alalak Utara Banjarmasin &amp; Jl. STM Loktabat Banjarbaru.
            </p>
            <button
              type="button"
              onClick={handleScrollDown}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#264B6F] transition-colors hover:text-[#40A6D6]"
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
