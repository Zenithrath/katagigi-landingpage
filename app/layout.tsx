import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kata Gigi — Sehat Tidak Harus Mahal | Banjarmasin & Banjarbaru",
  description:
    "Klinik Pratama Kata Gigi hadir di Banjarmasin (Jl. Perdagangan No. 2, Alalak Utara) dan Banjarbaru (Jl. STM, Loktabat Utara). Perawatan gigi hangat, estetik, dan terjangkau.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  keywords: [
    "Kata Gigi",
    "Klinik Pratama Kata Gigi",
    "klinik gigi Banjarmasin",
    "klinik gigi Banjarbaru",
    "klinik gigi Loktabat",
    "dokter gigi Banjarmasin",
    "dokter gigi Banjarbaru",
    "sehat tidak harus mahal",
  ],
  openGraph: {
    title: "Kata Gigi — Sehat Tidak Harus Mahal",
    description:
      "Klinik gigi di Banjarmasin (Alalak Utara) & Banjarbaru (Loktabat Utara). Perawatan lengkap, nyaman, dan harga terjangkau.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru",
    description:
      "Sehat tidak harus mahal. Hadir di Banjarmasin dan Loktabat Utara, Banjarbaru.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${jakarta.variable} ${mono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#F4F9FD] font-sans text-[#132F4A] antialiased"
      >
        {children}
      </body>
    </html>
  );
}
