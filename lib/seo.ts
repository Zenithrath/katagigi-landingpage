export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://katagigi-landingpage.vercel.app"
).replace(/\/$/, "");

export const DENTAL_FAQS = [
  {
    q: "Di mana alamat cabang Klinik Gigi Kata Gigi di Banjarmasin dan Banjarbaru?",
    a: "Kata Gigi hadir di dua lokasi: Cabang Banjarmasin di Jl. Perdagangan No. 2, RT.23, Alalak Utara, Banjarmasin Utara (Senin–Sabtu 09.00–20.30 WITA) dan Cabang Banjarbaru di Jl. STM, Loktabat Utara, Banjarbaru Utara (Senin–Sabtu 09.00–21.00 WITA).",
  },
  {
    q: "Berapa biaya scaling karang gigi dan konsultasi di Kata Gigi?",
    a: "Konsultasi & checkup gigi mulai Rp 25 ribu, scaling karang gigi mulai Rp 99 ribu, tambal estetik mulai Rp 200 ribu, dan pemasangan behel mulai Rp 2,49 juta dengan estimasi biaya transparan sebelum tindakan.",
  },
  {
    q: "Layanan perawatan gigi apa saja yang tersedia di Kata Gigi?",
    a: "Tersedia 6 poli dengan lebih dari 80 jenis tindakan: Umum & Scaling, Konservasi (tambal, veneer, bleaching, PSA), Ortodonsia (behel & retainer), Bedah Mulut (cabut gigi & odontektomi), Pedodonsia (perawatan gigi anak), serta Prostodonsia (gigi palsu & crown).",
  },
  {
    q: "Bagaimana cara reservasi jadwal dokter gigi di Kata Gigi?",
    a: "Cukup pilih cabang, poli layanan, tanggal, dan jam WITA pada form Reservasi Jadwal di website ini, lalu klik Konfirmasi via WhatsApp untuk terhubung langsung ke admin cabang Banjarmasin (0821-7775-5795) atau Banjarbaru Loktabat (0821-5618-8789).",
  },
];

export function buildDentalJsonLd() {
  const offerCatalog = {
    "@type": "OfferCatalog",
    name: "Layanan Klinik Gigi Kata Gigi",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Umum & Scaling Karang Gigi",
          description:
            "Konsultasi, checkup gigi, scaling karang gigi, dental spa, dan rontgen periapical.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 25000,
          maxPrice: 500000,
          priceCurrency: "IDR",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Konservasi Gigi (Tambal Estetik, Veneer, Bleaching & PSA)",
          description:
            "Tambal GIC/komposit sewarna gigi, veneer, bleaching, dan perawatan saluran akar.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 100000,
          maxPrice: 2200000,
          priceCurrency: "IDR",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Ortodonsia (Behel & Retainer)",
          description:
            "Pemasangan behel metal/estetik, kontrol behel berkala, Hawley & Clear Retainer.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 150000,
          maxPrice: 4000000,
          priceCurrency: "IDR",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Bedah Mulut (Cabut Gigi & Odontektomi)",
          description:
            "Cabut gigi tanpa/dengan penyulit, cabut gigi bungsu (gigi 8), odontektomi, dan bedah minor.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 150000,
          maxPrice: 2500000,
          priceCurrency: "IDR",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Pedodonsia (Perawatan Gigi Anak)",
          description:
            "Cabut gigi anak, tambal gigi anak, fissure sealant, dan aplikasi topikal fluor.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 100000,
          maxPrice: 650000,
          priceCurrency: "IDR",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: "Prostodonsia (Gigi Palsu & Crown)",
          description:
            "Gigi palsu akrilik, valplast, thermosens, crown/bridge PFM & E-Max, serta night guard.",
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 500000,
          maxPrice: 5800000,
          priceCurrency: "IDR",
        },
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru",
        alternateName: ["KataGigi", "Klinik Pratama Kata Gigi", "Kata Gigi Dental Clinic"],
        inLanguage: "id-ID",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "MedicalOrganization",
        "@id": `${SITE_URL}/#organization`,
        name: "Klinik Pratama Kata Gigi",
        alternateName: ["Kata Gigi", "Kata Gigi Dental Clinic"],
        slogan: "Sehat Tidak Harus Mahal",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/katagigi-logo.png`,
        },
        image: [
          `${SITE_URL}/images/hero-clinic.jpg`,
          `${SITE_URL}/images/clinic-vertical.jpg`,
        ],
        sameAs: [
          "https://katagigi.com",
          "https://www.instagram.com/katagigibjm/",
          "https://www.instagram.com/katagigibanjarbaru/",
        ],
        medicalSpecialty: [
          "https://schema.org/Dentistry",
          "https://schema.org/Pediatric",
        ],
        subOrganization: [
          { "@id": `${SITE_URL}/#branch-banjarmasin` },
          { "@id": `${SITE_URL}/#branch-banjarbaru` },
        ],
      },
      {
        "@type": "Dentist",
        "@id": `${SITE_URL}/#branch-banjarmasin`,
        name: "Klinik Pratama Kata Gigi Banjarmasin",
        description:
          "Klinik gigi terpercaya di Alalak Utara, Banjarmasin Utara. Melayani scaling mulai Rp99rb, tambal estetik, behel, cabut gigi, odontektomi, gigi anak, dan gigi palsu.",
        url: SITE_URL,
        telephone: "+62-821-7775-5795",
        priceRange: "Rp25.000 - Rp5.800.000",
        currenciesAccepted: "IDR",
        paymentAccepted: "Cash, QRIS, Debit Card, Bank Transfer",
        image: `${SITE_URL}/images/hero-clinic.jpg`,
        logo: `${SITE_URL}/images/katagigi-logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Perdagangan No. 2, RT.23, Alalak Utara, Kec. Banjarmasin Utara",
          addressLocality: "Banjarmasin",
          addressRegion: "Kalimantan Selatan",
          postalCode: "70124",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -3.2877,
          longitude: 114.5882,
        },
        areaServed: {
          "@type": "City",
          name: "Banjarmasin",
        },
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
            closes: "20:30",
          },
        ],
        hasOfferCatalog: offerCatalog,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Dentist",
        "@id": `${SITE_URL}/#branch-banjarbaru`,
        name: "Kata Gigi Banjarbaru (Loktabat)",
        description:
          "Klinik gigi modern berating 5.0★ di Jl. STM, Loktabat Utara, Banjarbaru. Melayani scaling, tambal komposit, ortodonti behel, bedah mulut, pedodonsia anak, dan prostodonsia.",
        url: SITE_URL,
        telephone: "+62-821-5618-8789",
        priceRange: "Rp25.000 - Rp5.800.000",
        currenciesAccepted: "IDR",
        paymentAccepted: "Cash, QRIS, Debit Card, Bank Transfer",
        image: [
          `${SITE_URL}/images/hero-clinic.jpg`,
          `${SITE_URL}/images/clinic-vertical.jpg`,
        ],
        logo: `${SITE_URL}/images/katagigi-logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. STM, Loktabat Utara, Kec. Banjarbaru Utara",
          addressLocality: "Banjarbaru",
          addressRegion: "Kalimantan Selatan",
          postalCode: "70714",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -3.4426,
          longitude: 114.8326,
        },
        areaServed: {
          "@type": "City",
          name: "Banjarbaru",
        },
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
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "61",
          bestRating: "5",
          worstRating: "1",
        },
        hasOfferCatalog: offerCatalog,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: DENTAL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda Kata Gigi",
            item: SITE_URL,
          },
        ],
      },
    ],
  };
}
