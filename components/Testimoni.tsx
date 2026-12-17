"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/data/content";

export default function Testimoni() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setStartIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const visibleItems = Array.from({ length: 3 }, (_, offset) => {
    const idx = (startIndex + offset) % testimonials.length;
    return testimonials[idx];
  });

  return (
    <section id="testimoni" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Ulasan Pasien"
            title="Pengalaman pasien setelah perawatan di KataGigi."
            desc="Rata-rata penilaian 4.9 dari 5.0 berdasarkan lebih dari 2.300 ulasan terverifikasi di Google."
          />

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Ulasan sebelumnya"
              className="btn-secondary flex h-10 w-10 items-center justify-center"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Ulasan berikutnya"
              className="btn-primary flex h-10 w-10 items-center justify-center"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <Reveal className="mt-10">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <article
                key={`${item.name}-${startIndex}-${idx}`}
                className={`glass-card glass-card-hover animate-fade flex min-h-[15rem] flex-col justify-between p-6 ${
                  idx === 2 ? "md:hidden lg:flex" : ""
                }`}
              >
                <div>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="Penilaian 5 dari 5 bintang"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <h3 className="mt-3.5 text-[15.5px] font-bold tracking-tight text-[#0F2233]">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#526373]">
                    “{item.text}”
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#E2E8EE] pt-4">
                  <span className="text-xs font-bold text-[#0F2233]">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#264B6F]">
                    {item.treatment}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
