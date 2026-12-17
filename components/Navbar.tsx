"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { branches, site } from "@/data/content";
import { smoothScrollToId } from "./SmoothScrollProvider";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "layanan", label: "Layanan", href: "#layanan" },
  { id: "cabang", label: "Cabang", href: "#cabang" },
  { id: "reservasi", label: "Reservasi", href: "#reservasi" },
] as const;

const NOTCH_BG = "#FFFFFF";
const NOTCH_STROKE = "rgba(64, 166, 214, 0.28)";
const callHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("beranda");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lockUntil = useRef<number>(0);

  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const syncPill = useCallback((id: string) => {
    const container = navRef.current;
    const target = itemRefs.current[id];
    if (!container || !target) return;
    setPill({
      left: target.offsetLeft,
      width: target.offsetWidth,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    syncPill(activeId);
    const onResize = () => syncPill(activeId);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, syncPill]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.4);
      if (Date.now() < lockUntil.current) return;

      const offset = window.innerHeight * 0.36;
      let current: string = "beranda";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    lockUntil.current = Date.now() + 950;
    smoothScrollToId(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Crisp Pure-White Top Bezel Lip fused seamlessly with the sloped notch */}
      <div
        aria-hidden="true"
        className="h-[5px] w-full"
        style={{ backgroundColor: NOTCH_BG }}
      />

      {/* Desktop Flanking Elements: Visible cleanly over the Hero, fades out on scroll so only the sloped notch floats over content */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-[5px] z-40 hidden items-center justify-between px-7 pt-4 transition-all duration-300 lg:flex xl:px-11 ${
          scrolled ? "-translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {/* Top-Left Official Kata Gigi Logo — Pure Transparent, Zero Box */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("beranda");
          }}
          aria-label="Kata Gigi — Sehat Tidak Harus Mahal"
          tabIndex={scrolled ? -1 : 0}
          className={`group inline-flex items-center transition-transform duration-200 hover:-translate-y-0.5 ${
            scrolled ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <img
            src="/images/katagigi-logo.png"
            alt="Kata Gigi — Sehat Tidak Harus Mahal"
            width={136}
            height={99}
            className="h-11 w-auto object-contain drop-shadow-[0_2px_14px_rgba(255,255,255,0.92)] xl:h-12"
            draggable={false}
          />
        </a>

        {/* Top-Right Real Branches + Scroll-to-Reservasi CTA (High-Contrast White Over Royal Blue Wall) */}
        <div
          className={`flex items-center gap-5 xl:gap-6 ${
            scrolled ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <a
            href={callHref}
            className="hidden items-center gap-2 text-[12px] font-medium text-white/95 drop-shadow-[0_1px_10px_rgba(6,24,46,0.55)] transition-colors hover:text-[#9EDDF9] 2xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#7AD0F5]" />
            <span>{site.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToSection("cabang")}
            className="hidden cursor-pointer items-start gap-2 text-left text-[11.5px] leading-[1.38] text-white/95 drop-shadow-[0_1px_10px_rgba(6,24,46,0.55)] transition-colors hover:text-white xl:inline-flex"
          >
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7AD0F5]" />
            <span>
              <span className="font-semibold text-white">
                Banjarmasin · Alalak Utara
              </span>
              <span className="block text-white/80">
                Banjarbaru · Jl. STM Loktabat
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("reservasi")}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-white px-4.5 py-2.5 text-[12.5px] font-semibold text-[#102B46] shadow-[0_10px_26px_rgba(6,24,46,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFF8FE]"
          >
            <span>Reservasi</span>
          </button>
        </div>
      </div>

      {/* Centered Gently-Sloped White MacBook Notch Assembly */}
      <div className="relative z-50 flex flex-col items-center">
        <div
          className="animate-notch-drop pointer-events-auto relative -mt-px flex items-start justify-center"
          style={{
            filter: "drop-shadow(0 12px 26px rgba(38, 75, 111, 0.14))",
          }}
        >
          {/* Left Gently-Sloped S-Curve Wing */}
          <svg
            aria-hidden="true"
            viewBox="0 0 84 52"
            preserveAspectRatio="none"
            className="-mr-px h-[46px] w-[42px] shrink-0 sm:h-[48px] sm:w-[54px] lg:h-[52px] lg:w-[84px]"
          >
            <path d="M0,0 L84,0 L84,52 C50,52 34,0 0,0 Z" fill={NOTCH_BG} />
            <path
              d="M0,0.6 C34,0.6 50,51.4 84,51.4"
              fill="none"
              stroke={NOTCH_STROKE}
              strokeWidth="1"
            />
          </svg>

          {/* Center White Notch Body */}
          <div
            className="relative flex h-[46px] items-center px-2.5 sm:h-[48px] sm:px-3 lg:h-[52px] lg:px-3.5"
            style={{
              backgroundColor: NOTCH_BG,
              borderBottom: `1px solid ${NOTCH_STROKE}`,
            }}
          >
            {/* Desktop Nav with Smooth Sliding Sky-Blue Active Pill */}
            <nav
              ref={navRef}
              aria-label="Navigasi utama"
              className="relative hidden items-center gap-0.5 lg:flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#40A6D6] to-[#2B8EC0] shadow-[0_4px_14px_rgba(64,166,214,0.34)] transition-[transform,width,opacity] duration-450 ease-[cubic-bezier(0.22,1.08,0.36,1)] motion-reduce:transition-none"
                style={{
                  transform: `translate3d(${pill.left}px, 0, 0)`,
                  width: pill.width,
                  opacity: pill.ready ? 1 : 0,
                }}
              />

              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      itemRefs.current[item.id] = node;
                    }}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold tracking-[-0.01em] transition-colors duration-250 ${isActive
                      ? "text-white"
                      : "text-[#264B6F]/75 hover:text-[#132F4A]"
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Notch Interior: Authentic Colored Transparent Logo + Menu Trigger */}
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="#beranda"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("beranda");
                }}
                aria-label="Kata Gigi — Sehat Tidak Harus Mahal"
                className="inline-flex items-center"
              >
                <img
                  src="/images/katagigi-logo.png"
                  alt="Kata Gigi"
                  width={84}
                  height={61}
                  className="h-8 w-auto object-contain"
                  draggable={false}
                />
              </a>

              <span aria-hidden="true" className="h-4 w-px bg-[#264B6F]/15" />

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
                aria-expanded={mobileOpen}
                aria-controls="katagigi-mobile-menu"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#264B6F] transition-colors hover:bg-[#EAF5FC]"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Right Gently-Sloped S-Curve Wing */}
          <svg
            aria-hidden="true"
            viewBox="0 0 84 52"
            preserveAspectRatio="none"
            className="-ml-px h-[46px] w-[42px] shrink-0 sm:h-[48px] sm:w-[54px] lg:h-[52px] lg:w-[84px]"
          >
            <path d="M0,0 L84,0 C50,0 34,52 0,52 Z" fill={NOTCH_BG} />
            <path
              d="M0,51.4 C34,51.4 50,0.6 84,0.6"
              fill="none"
              stroke={NOTCH_STROKE}
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Mobile Frosted White & Sky-Blue Dropdown Sheet */}
        {mobileOpen && (
          <div
            id="katagigi-mobile-menu"
            className="animate-drawer-in pointer-events-auto mt-2.5 w-[min(calc(100vw-2rem),22.5rem)] rounded-2xl border border-[#40A6D6]/25 bg-white/95 p-4 text-[#132F4A] shadow-[0_24px_48px_rgba(38,75,111,0.18)] backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Navigasi seluler" className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition-colors ${isActive
                      ? "bg-gradient-to-r from-[#40A6D6] to-[#2B8EC0] text-white shadow-[0_4px_12px_rgba(64,166,214,0.3)]"
                      : "bg-[#F1F8FD] text-[#264B6F] hover:bg-[#E4F2FB]"
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-3.5 space-y-2.5 border-t border-[#264B6F]/10 pt-3.5 text-[11.5px] text-[#486884]">
              {branches.map((branch) => (
                <div
                  key={branch.name}
                  className="rounded-xl border border-[#40A6D6]/15 bg-[#F6FBFF] p-2.5"
                >
                  <p className="font-semibold text-[#132F4A]">
                    {branch.shortName}
                  </p>
                  <p className="mt-0.5 flex items-start gap-1.5 text-[#486884]">
                    <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#40A6D6]" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="mt-1 flex items-center justify-between text-[11px] text-[#5B7A96]">
                    <span>{branch.hours}</span>
                    <a
                      href={branch.waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#264B6F] hover:text-[#40A6D6] hover:underline"
                    >
                      {branch.phone}
                    </a>
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("reservasi")}
              className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#264B6F] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(38,75,111,0.22)] transition-colors hover:bg-[#1C3B59]"
            >
              <span>Buat Jadwal Reservasi</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
