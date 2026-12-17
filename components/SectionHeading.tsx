import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <Reveal className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
          isDark ? "text-[#65B8D6]" : "text-[#264B6F]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-6 ${isDark ? "bg-[#65B8D6]" : "bg-[#40A6D6]"}`}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`mt-3 text-2xl font-semibold leading-[1.15] tracking-[-0.028em] sm:text-3xl lg:text-[2.25rem] ${
          isDark ? "text-white" : "text-[#0F2233]"
        }`}
      >
        {title}
      </h2>

      {desc ? (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-[15px] ${
            isDark ? "text-white/70" : "text-[#526373]"
          }`}
        >
          {desc}
        </p>
      ) : null}
    </Reveal>
  );
}
