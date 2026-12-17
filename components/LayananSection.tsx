import {
  Baby,
  Crown,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export interface PoliService {
  id: string;
  code: string;
  title: string;
  bookingLabel: string;
  price: string;
  shortPrice: string;
  highlights: string;
  icon: React.ReactNode;
}

export const LEFT_POLI: PoliService[] = [
  {
    id: "umum",
    code: "UM",
    title: "Umum & Scaling",
    bookingLabel: "Umum · Scaling & Checkup",
    price: "Mulai Rp 25 rb",
    shortPrice: "Rp 25 rb+",
    highlights: "Checkup · Scaling 99 rb · Dental Spa",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: "konservasi",
    code: "KV",
    title: "Konservasi",
    bookingLabel: "Konservasi · Tambal & Veneer",
    price: "Mulai Rp 100 rb",
    shortPrice: "Rp 100 rb+",
    highlights: "Tambal · Veneer · Bleaching · PSA",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    id: "ortodonsia",
    code: "ORTO",
    title: "Ortodonsia",
    bookingLabel: "Ortodonsia · Behel & Kontrol",
    price: "Mulai Rp 150 rb",
    shortPrice: "Rp 150 rb+",
    highlights: "Behel Metal · Kontrol · Retainer",
    icon: <Smile className="h-4 w-4" />,
  },
];

export const RIGHT_POLI: PoliService[] = [
  {
    id: "bedah-mulut",
    code: "BM",
    title: "Bedah Mulut",
    bookingLabel: "Bedah Mulut · Cabut & Odontektomi",
    price: "Mulai Rp 150 rb",
    shortPrice: "Rp 150 rb+",
    highlights: "Cabut Gigi · Gigi 8 · Odontektomi",
    icon: <Stethoscope className="h-4 w-4" />,
  },
  {
    id: "pedodonsia",
    code: "PDO",
    title: "Pedodonsia",
    bookingLabel: "Pedodonsia · Gigi Anak",
    price: "Mulai Rp 100 rb",
    shortPrice: "Rp 100 rb+",
    highlights: "Cabut & Tambal Anak · Fluor · Sealant",
    icon: <Baby className="h-4 w-4" />,
  },
  {
    id: "prostodonsia",
    code: "PRO",
    title: "Prostodonsia",
    bookingLabel: "Prostodonsia · Gigi Palsu & Crown",
    price: "Mulai Rp 500 rb",
    shortPrice: "Rp 500 rb+",
    highlights: "Akrilik · Valplast · Crown · Guard",
    icon: <Crown className="h-4 w-4" />,
  },
];

export const ALL_POLI: PoliService[] = [...LEFT_POLI, ...RIGHT_POLI];
