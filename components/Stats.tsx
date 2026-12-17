import Reveal from "./Reveal";
import { stats } from "@/data/content";

export default function Stats() {
  return (
    <section className="relative z-10 -mt-14 pb-2 sm:-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <dl className="card-navy relative grid grid-cols-2 gap-x-6 gap-y-8 overflow-hidden rounded-[2rem] px-6 py-8 shadow-[0_30px_60px_-30px_rgba(10,28,47,0.65)] ring-1 ring-white/10 sm:px-8 sm:py-9 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 lg:px-4">
            <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-20" />
            {stats.map((s) => (
              <div key={s.label} className="relative lg:px-7">
                <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {s.value}
                </dd>
                <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-200/70">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
