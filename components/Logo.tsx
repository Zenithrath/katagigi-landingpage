import { site } from "@/data/content";

export default function Logo({
  tone = "dark",
  subtitle = site.tagline,
}: {
  tone?: "dark" | "light";
  subtitle?: string;
}) {
  const isLight = tone === "light";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          isLight
            ? "bg-white text-[#264B6F]"
            : "bg-[#0D2235] text-white"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 4.4c-1.4-1.2-3.4-1.6-5-.8C4.6 4.5 3.4 7 4.2 9.2c.5 1.4 1.2 2.7 1.6 4.1.4 1.6.4 3.4 1.1 4.9.3.7 1.2.8 1.7.2.7-1 .4-2.6 1.1-3.7.4-.5 1.2-.5 1.6 0 .7 1.1.4 2.7 1.1 3.7.5.6 1.4.5 1.7-.2.7-1.5.7-3.3 1.1-4.9.4-1.4 1.1-2.7 1.6-4.1.8-2.2-.4-4.7-2.8-5.6-1.6-.8-3.6-.4-5 .8Z"
            fill="currentColor"
          />
          <circle cx="17.5" cy="6" r="1.5" fill="#40A6D6" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block text-[16px] font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#0D2235]"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`mt-1 block text-[9px] font-medium uppercase tracking-[0.16em] ${
            isLight ? "text-white/65" : "text-[#264B6F]/75"
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
}
