"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __katagigiLenis?: Lenis | null;
  }
}

export function smoothScrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = window.__katagigiLenis;
  if (lenis) {
    lenis.scrollTo(target, {
      offset: 0,
      duration: 0.9,
    });
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.__katagigiLenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    window.__katagigiLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(raf);
      window.__katagigiLenis = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
