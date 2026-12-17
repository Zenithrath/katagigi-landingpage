import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kata Gigi — Klinik Gigi Banjarmasin & Banjarbaru",
    short_name: "Kata Gigi",
    description:
      "Klinik Pratama Kata Gigi — Sehat Tidak Harus Mahal. Perawatan gigi di Banjarmasin (Alalak Utara) & Banjarbaru (Jl. STM Loktabat).",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F9FD",
    theme_color: "#264B6F",
    lang: "id",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
