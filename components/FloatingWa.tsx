import { CalendarCheck, MessageCircle } from "lucide-react";
import { site } from "@/data/content";

export default function FloatingWa() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/80 bg-white/85 px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md gap-2.5">
          <a
            href={site.phoneHref}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
          >
            <MessageCircle className="h-4 w-4 text-[#40A6D6]" />
            <span>Chat WhatsApp</span>
          </a>
          <a
            href="#reservasi"
            className="btn-primary inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Reservasi</span>
          </a>
        </div>
      </div>

      <a
        href={site.phoneHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp KataGigi"
        className="btn-primary fixed bottom-6 right-6 z-40 hidden h-12 w-12 items-center justify-center lg:flex"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </>
  );
}
