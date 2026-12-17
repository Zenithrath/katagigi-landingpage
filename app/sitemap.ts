import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/hero-clinic.jpg`,
        `${SITE_URL}/images/clinic-vertical.jpg`,
        `${SITE_URL}/images/katagigi-logo.png`,
      ],
    },
  ];
}
