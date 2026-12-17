import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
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

export const viewport: Viewport = {
  themeColor: "#264B6F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru (Loktabat)",
    template: "%s | Kata Gigi Dental Clinic",
  },
  description:
    "Klinik Pratama Kata Gigi (rating 5.0★) di Alalak Utara Banjarmasin & Jl. STM Loktabat Banjarbaru. Scaling mulai Rp99rb, tambal estetik, behel, cabut gigi & gigi anak.",
  applicationName: "Kata Gigi Dental Clinic",
  authors: [{ name: "Klinik Pratama Kata Gigi", url: SITE_URL }],
  creator: "Klinik Pratama Kata Gigi",
  publisher: "Klinik Pratama Kata Gigi",
  category: "Health & Dental Care",
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
    },
  },
  keywords: [
    "klinik gigi Banjarmasin",
    "klinik gigi Banjarbaru",
    "dental clinic Banjarmasin",
    "dental clinic Banjarbaru",
    "dokter gigi Banjarmasin",
    "dokter gigi Banjarbaru",
    "dokter gigi Loktabat",
    "klinik gigi Alalak Utara",
    "klinik gigi terdekat Banjarmasin",
    "scaling gigi Banjarmasin",
    "scaling gigi murah Banjarbaru",
    "behel gigi Banjarmasin",
    "ortodonti Banjarbaru",
    "tambal gigi estetik",
    "cabut gigi bungsu odontektomi",
    "dokter gigi anak Banjarmasin",
    "gigi palsu Banjarmasin",
    "Kata Gigi",
    "Klinik Pratama Kata Gigi",
    "sehat tidak harus mahal",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", sizes: "256x256", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru (Loktabat)",
    description:
      "Sehat Tidak Harus Mahal. 6 poli perawatan gigi & 80+ tindakan: scaling mulai Rp99rb, tambal estetik, behel, bedah mulut, gigi anak & gigi palsu.",
    url: SITE_URL,
    siteName: "Klinik Pratama Kata Gigi",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/hero-clinic.jpg",
        width: 1280,
        height: 960,
        alt: "Interior Resepsionis & Ruang Tunggu Klinik Pratama Kata Gigi Banjarmasin & Banjarbaru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru",
    description:
      "Sehat tidak harus mahal. Scaling mulai Rp99rb, tambal, behel, cabut & gigi anak di Alalak Utara Banjarmasin & Jl. STM Loktabat Banjarbaru.",
    images: ["/images/hero-clinic.jpg"],
  },
  other: {
    "geo.region": "ID-KS",
    "geo.placename": "Banjarmasin, Banjarbaru, Kalimantan Selatan",
    "geo.position": "-3.2877;114.5882",
    ICBM: "-3.2877, 114.5882",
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
