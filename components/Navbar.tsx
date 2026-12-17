"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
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

  const [pill, setPill] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({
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

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    lockUntil.current = Date.now() + 950;
    smoothScrollToId(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Subtle Backdrop Scrim When Mobile Notch Expands (Tap Outside to Collapse) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="pointer-events-auto fixed inset-0 z-40 bg-[#081F38]/30 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Crisp Pure-White Top Bezel Lip fused seamlessly with the sloped notch */}
      <div
        aria-hidden="true"
        className="relative z-50 h-[5px] w-full"
        style={{ backgroundColor: NOTCH_BG }}
      />

      {/* Desktop Flanking Elements: Visible over Hero, fades out on scroll */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-[5px] z-40 hidden items-center justify-between px-7 pt-4 transition-all duration-300 lg:flex xl:px-11 ${
          scrolled ? "-translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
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

      {/* DESKTOP: Centered Gently-Sloped White MacBook Notch */}
      <div className="relative z-50 hidden flex-col items-center lg:flex">
        <div
          className="animate-notch-drop pointer-events-auto relative -mt-px flex items-start justify-center"
          style={{
            filter: "drop-shadow(0 12px 26px rgba(38, 75, 111, 0.14))",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 84 52"
            preserveAspectRatio="none"
            className="-mr-px h-[52px] w-[84px] shrink-0"
          >
            <path d="M0,0 L84,0 L84,52 C50,52 34,0 0,0 Z" fill={NOTCH_BG} />
            <path
              d="M0,0.6 C34,0.6 50,51.4 84,51.4"
              fill="none"
              stroke={NOTCH_STROKE}
              strokeWidth="1"
            />
          </svg>

          <div
            className="relative flex h-[52px] items-center px-3.5"
            style={{
              backgroundColor: NOTCH_BG,
              borderBottom: `1px solid ${NOTCH_STROKE}`,
            }}
          >
            <nav
              ref={navRef}
              aria-label="Navigasi utama"
              className="relative flex items-center gap-0.5"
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
                    className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold tracking-[-0.01em] transition-colors duration-250 ${
                      isActive
                        ? "text-white"
                        : "text-[#264B6F]/75 hover:text-[#132F4A]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 84 52"
            preserveAspectRatio="none"
            className="-ml-px h-[52px] w-[84px] shrink-0"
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
      </div>

      {/* MOBILE (< 1024px): Unified Morphing White Sloped Notch — Menu Expands DIRECTLY Out of the Notch! */}
      <div className="relative z-50 flex flex-col items-center lg:hidden">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="animate-notch-drop pointer-events-auto relative -mt-px flex items-start justify-center"
          style={{
            filter: "drop-shadow(0 14px 28px rgba(16, 43, 70, 0.18))",
          }}
        >
          {/* Left Shoulder Wing: Gently sloped when compact, sleek concave fillet welded to top bezel when expanded */}
          {mobileOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 22 22"
              className="-mr-px h-[22px] w-[22px] shrink-0"
            >
              <path d="M22,0 L22,22 A22,22 0 0,0 0,0 Z" fill={NOTCH_BG} />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 84 52"
              preserveAspectRatio="none"
              className="-mr-px h-[46px] w-[42px] shrink-0 sm:h-[48px] sm:w-[54px]"
            >
              <path d="M0,0 L84,0 L84,52 C50,52 34,0 0,0 Z" fill={NOTCH_BG} />
              <path
                d="M0,0.6 C34,0.6 50,51.4 84,51.4"
                fill="none"
                stroke={NOTCH_STROKE}
                strokeWidth="1"
              />
            </svg>
          )}

          {/* Unified Expanding Notch Housing */}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className={`relative overflow-hidden bg-white ${
              mobileOpen
                ? "w-[min(calc(100vw-48px),22rem)] rounded-b-[24px] px-4 pb-4 pt-2"
                : "flex h-[46px] items-center px-2.5 sm:h-[48px] sm:px-3"
            }`}
            style={{
              borderBottom: `1px solid ${NOTCH_STROKE}`,
            }}
          >
            {/* Top Bar Row inside Notch */}
            <div
              className={`flex items-center ${
                mobileOpen ? "justify-between pb-1" : "gap-3"
              }`}
            >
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

              {!mobileOpen && (
                <span aria-hidden="true" className="h-4 w-px bg-[#264B6F]/15" />
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
                aria-expanded={mobileOpen}
                aria-controls="katagigi-mobile-menu"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#264B6F] transition-colors ${
                  mobileOpen
                    ? "bg-[#EFF7FD] hover:bg-[#E1F1FC]"
                    : "hover:bg-[#EAF5FC]"
                }`}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Expanded Content Growing Directly Inside the Notch */}
            <AnimatePresence initial={false}>
              {mobileOpen && (
                <motion.div
                  id="katagigi-mobile-menu"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {/* Clean Vertical Nav List */}
                  <nav
                    aria-label="Navigasi seluler"
                    className="mt-2.5 space-y-1 border-t border-[#264B6F]/10 pt-2.5"
                  >
                    {NAV_ITEMS.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                            isActive
                              ? "bg-gradient-to-r from-[#40A6D6] to-[#2B8EC0] text-white shadow-[0_4px_12px_rgba(64,166,214,0.28)]"
                              : "text-[#1D3F5F] hover:bg-[#F2F8FD]"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronRight
                            className={`h-4 w-4 ${
                              isActive ? "text-white/90" : "text-[#90ACC4]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </nav>

                  {/* Compact Zero-Wrap 2-Branch Strip */}
                  <div className="mt-3 space-y-2 border-t border-[#264B6F]/10 pt-3">
                    {branches.map((branch) => (
                      <div
                        key={branch.name}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[#F5FAFE] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-semibold text-[#102B46]">
                            {branch.shortName}
                          </p>
                          <p className="truncate text-[10.5px] text-[#5B7994]">
                            {branch.hours
                              .replace("Senin – Sabtu · ", "Sen–Sab · ")
                              .replace(" – ", "–")
                              .replace(" WITA", "")}
                          </p>
                        </div>
                        <a
                          href={branch.waHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#264B6F] ring-1 ring-[#264B6F]/10 transition-colors hover:text-[#40A6D6]"
                        >
                          <Phone className="h-3 w-3 text-[#40A6D6]" />
                          <span>{branch.phone.replace("+62 ", "0")}</span>
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Single Clean Action CTA */}
                  <button
                    type="button"
                    onClick={() => scrollToSection("reservasi")}
                    className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#264B6F] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(38,75,111,0.22)] transition-colors hover:bg-[#1B3A58]"
                  >
                    <span>Buat Jadwal Reservasi</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Shoulder Wing */}
          {mobileOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 22 22"
              className="-ml-px h-[22px] w-[22px] shrink-0"
            >
              <path d="M0,0 L0,22 A22,22 0 0,1 22,0 Z" fill={NOTCH_BG} />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 84 52"
              preserveAspectRatio="none"
              className="-ml-px h-[46px] w-[42px] shrink-0 sm:h-[48px] sm:w-[54px]"
            >
              <path d="M0,0 L84,0 C50,0 34,52 0,52 Z" fill={NOTCH_BG} />
              <path
                d="M0,51.4 C34,51.4 50,0.6 84,0.6"
                fill="none"
                stroke={NOTCH_STROKE}
                strokeWidth="1"
              />
            </svg>
          )}
        </motion.div>
      </div>
    </header>
  );
}
