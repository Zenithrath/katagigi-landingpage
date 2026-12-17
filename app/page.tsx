import KataGigiLanding from "@/components/KataGigiLanding";
import { buildDentalJsonLd } from "@/lib/seo";

const jsonLd = buildDentalJsonLd();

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
