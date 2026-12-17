import KataGigiLanding from "@/components/KataGigiLanding";
import { site } from "@/data/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Klinik Pratama Kata Gigi",
  slogan: site.tagline,
  url: site.website,
  description:
    "Klinik Pratama Kata Gigi — Sehat Tidak Harus Mahal. Melayani perawatan gigi anak hingga dewasa di Banjarmasin (Jl. Perdagangan No. 2, Alalak Utara) dan Banjarbaru (Jl. STM, Loktabat Utara).",
  image: "/images/hero-clinic.jpg",
  logo: "/images/katagigi-logo.png",
  telephone: site.phone,
  priceRange: "Rp",
  address: [
    {
      "@type": "PostalAddress",
      name: "Klinik Pratama Kata Gigi Banjarmasin",
      streetAddress: "Jl. Perdagangan No. 2, RT.23, Alalak Utara, Banjarmasin Utara",
      addressLocality: "Banjarmasin",
      addressRegion: "Kalimantan Selatan",
      postalCode: "70124",
      addressCountry: "ID",
    },
    {
      "@type": "PostalAddress",
      name: "Kata Gigi Banjarbaru (Loktabat)",
      streetAddress: "Jl. STM, Loktabat Utara, Banjarbaru Utara",
      addressLocality: "Banjarbaru",
      addressRegion: "Kalimantan Selatan",
      addressCountry: "ID",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Banjarmasin" },
    { "@type": "City", name: "Banjarbaru" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <KataGigiLanding />
    </>
  );
}
