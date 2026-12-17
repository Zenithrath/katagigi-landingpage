"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { DENTAL_FAQS } from "@/lib/seo";

export default function FaqCompactSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-20 bg-[#F5FAFE] px-4 pb-8 pt-4 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="faq-heading"
            className="text-[clamp(1.2rem,1.9vw,1.5rem)] font-semibold tracking-[-0.025em] text-[#102B46]"
          >
            Pertanyaan Umum
          </h2>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#40A6D6]">
            FAQ
          </span>
        </div>

        <div className="mt-4 divide-y divide-[#264B6F]/10 overflow-hidden rounded-2xl border border-[#264B6F]/10 bg-white">
          {DENTAL_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-[13px] font-semibold text-[#102B46] transition-colors hover:bg-[#F8FCFF] sm:px-5 sm:text-[13.5px]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#40A6D6] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[12.5px] leading-relaxed text-[#4E6D88] sm:px-5">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
