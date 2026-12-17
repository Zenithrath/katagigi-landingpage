export const site = {
  name: "Kata Gigi",
  tagline: "Sehat Tidak Harus Mahal",
  city: "Banjarmasin & Banjarbaru",
  phone: "+62 821-7775-5795",
  waNumber: "6282177755795",
  phoneHref:
    "https://wa.me/6282177755795?text=Halo%20Admin%20Kata%20Gigi%2C%20saya%20ingin%20konsultasi%2Freservasi%20jadwal%20periksa.%20Mohon%20info%20jadwal%20yang%20tersedia.",
  phoneBanjarbaru: "+62 821-5618-8789",
  waNumberBanjarbaru: "6282156188789",
  phoneBanjarbaruHref:
    "https://wa.me/6282156188789?text=Halo%20Admin%20Kata%20Gigi%20Banjarbaru%20(Loktabat)%2C%20saya%20ingin%20konsultasi%2Freservasi%20jadwal%20periksa.",
  website: "https://katagigi.com",
  email: "halo@katagigi.com",
  address: "Jl. Perdagangan No. 2, RT.23, Alalak Utara, Banjarmasin Utara, Banjarmasin 70124",
  addressBanjarbaru: "Jl. STM, Loktabat Utara, Kec. Banjarbaru Utara, Kota Banjarbaru, Kalsel",
  hours: "Senin – Sabtu · 09.00 – 20.30 / 21.00 WITA",
  hoursShort: "Senin – Sabtu, 09.00 – 21.00",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Klinik%20Pratama%20Kata%20Gigi%20Banjarmasin",
  mapsUrlBanjarbaru:
    "https://www.google.com/maps/search/?api=1&query=Kata%20Gigi%20Jalan%20STM%20Loktabat%20Utara%20Banjarbaru",
  mapsEmbed:
    "https://www.google.com/maps?q=Klinik%20Pratama%20Kata%20Gigi%20Jl.%20Perdagangan%20No.2%20Banjarmasin&output=embed",
};

export const waLink = (message: string) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#mengapa" },
  { label: "Layanan", href: "#layanan" },
  { label: "Dokter", href: "#dokter" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Reservasi", href: "#reservasi" },
];

export const heroImages = {
  main: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1800&auto=format&fit=crop",
  secondary:
    "https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81?q=80&w=900&auto=format&fit=crop",
};

export const aboutCollage = {
  left: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=900&auto=format&fit=crop",
  bottom:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1000&auto=format&fit=crop",
  right:
    "https://images.unsplash.com/photo-1674775372047-27fb6492c9a2?q=80&w=900&auto=format&fit=crop",
};

export const clinicImage =
  "https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81?q=80&w=1000&auto=format&fit=crop";

export const careImage =
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop";

export const stats = [
  { value: "2 Cabang", label: "Banjarmasin & Loktabat Banjarbaru" },
  { value: "Sen–Sab", label: "Buka mulai 09.00 hingga malam WITA" },
  { value: "Terjangkau", label: "Sesuai prinsip Sehat Tidak Harus Mahal" },
  { value: "Lengkap", label: "Perawatan gigi anak hingga dewasa" },
];

export const valueProps = [
  {
    icon: "heart",
    title: "Dokter Spesialis & Ramah",
    desc: "Ditangani langsung oleh dokter umum dan spesialis yang sabar, teliti, dan komunikatif.",
  },
  {
    icon: "shield",
    title: "Peralatan Modern & Steril",
    desc: "Protokol sterilisasi berstandar klinik modern untuk tindakan yang aman dan presisi.",
  },
  {
    icon: "wallet",
    title: "Harga Transparan di Awal",
    desc: "Estimasi biaya selalu dijelaskan sebelum tindakan dimulai. Tanpa biaya tersembunyi.",
  },
  {
    icon: "chair",
    title: "Tenang & Minim Nyeri",
    desc: "Pendekatan lembut untuk anak maupun dewasa agar ke dokter gigi terasa menenangkan.",
  },
];

export const services = [
  {
    code: "01",
    icon: "sparkles",
    title: "Scaling & Pembersihan",
    desc: "Bersihkan plak dan karang gigi secara menyeluruh untuk gusi sehat dan napas segar.",
    image:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?q=80&w=900&auto=format&fit=crop",
    startPrice: "Rp 99 rb",
    items: [
      { name: "Konsultasi & checkup", price: "Rp 25–100 rb" },
      { name: "Scaling karang gigi", price: "Rp 99–300 rb" },
      { name: "Dental spa", price: "Rp 199–300 rb" },
    ],
  },
  {
    code: "02",
    icon: "smile",
    title: "Behel / Ortodonti",
    desc: "Rapikan susunan gigi dengan pilihan braket modern dan kontrol berkala terukur.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=900&auto=format&fit=crop",
    startPrice: "Rp 2,5 jt",
    tag: "Paling dicari",
    items: [
      { name: "Behel metal", price: "Rp 2,5–4 jt" },
      { name: "Kontrol behel", price: "Rp 150–550 rb" },
      { name: "Retainer Hawley / clear", price: "Rp 550 rb–1 jt" },
    ],
  },
  {
    code: "03",
    icon: "gem",
    title: "Tambal & Estetika Gigi",
    desc: "Perbaiki gigi berlubang hingga bleaching dan veneer dengan warna tampak alami.",
    image:
      "https://images.unsplash.com/photo-1679136287096-cb864ebf9b10?q=80&w=900&auto=format&fit=crop",
    startPrice: "Rp 200 rb",
    items: [
      { name: "Tambal GIC / komposit", price: "Rp 200–350 rb" },
      { name: "Veneer direct", price: "Rp 400–500 rb" },
      { name: "Bleaching", price: "Rp 599 rb–1,2 jt" },
    ],
  },
  {
    code: "04",
    icon: "syringe",
    title: "Pencabutan & Implan",
    desc: "Tindakan aman dengan anestesi modern, dari cabut gigi bungsu hingga implan.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=900&auto=format&fit=crop",
    startPrice: "Rp 150 rb",
    items: [
      { name: "Cabut gigi", price: "Rp 150 rb–1,5 jt" },
      { name: "Odontektomi gigi bungsu", price: "Rp 1,25–2,5 jt" },
      { name: "Implan gigi", price: "Mulai Rp 6,5 jt" },
    ],
  },
  {
    code: "05",
    icon: "baby",
    title: "Klinik Gigi Anak",
    desc: "Pendekatan ramah dan menyenangkan agar si kecil berani merawat gigi sejak dini.",
    image:
      "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=900&auto=format&fit=crop",
    startPrice: "Rp 100 rb",
    items: [
      { name: "Fissure sealant", price: "Rp 150–200 rb" },
      { name: "Tambal permanen anak", price: "Rp 150–350 rb" },
      { name: "Aplikasi fluor", price: "Mulai Rp 100 rb" },
    ],
  },
];

export const steps = [
  {
    number: "01",
    icon: "calendar",
    title: "Pilih Jadwal & Cabang",
    desc: "Chat WhatsApp atau isi form singkat untuk memilih cabang, dokter, dan jam periksa tanpa antre.",
  },
  {
    number: "02",
    icon: "stethoscope",
    title: "Pemeriksaan & Estimasi Jelas",
    desc: "Dokter memeriksa kondisi gigi secara menyeluruh dan menjelaskan rencana serta rincian biaya di awal.",
  },
  {
    number: "03",
    icon: "heart",
    title: "Tindakan Lembut & Kontrol",
    desc: "Perawatan dilakukan dengan alat steril dan anestesi modern, disertai pengingat jadwal kontrol via WhatsApp.",
  },
];

export const doctors = [
  {
    name: "drg. Amelia Putri",
    role: "Dokter Gigi Umum",
    schedule: "Senin – Jumat",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=640&auto=format&fit=crop",
  },
  {
    name: "drg. Budi Santoso, Sp.KG",
    role: "Spesialis Konservasi Gigi",
    schedule: "Senin – Sabtu",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=640&auto=format&fit=crop",
  },
  {
    name: "drg. Sinta Maharani, Sp.Ort",
    role: "Spesialis Ortodonti (Behel)",
    schedule: "Selasa – Minggu",
    photo:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=640&auto=format&fit=crop",
  },
  {
    name: "drg. Rizky Pratama",
    role: "Dokter Gigi Anak",
    schedule: "Rabu – Minggu",
    photo:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=640&auto=format&fit=crop",
  },
];

export const testimonials = [
  {
    headline: "Gigi jauh lebih bersih & cerah",
    name: "Ratna Wijaya",
    treatment: "Scaling + Bleaching",
    text: "Pelayanan ramah, dokter sangat teliti menjelaskan tiap langkah, dan hasilnya memuaskan banget. Sama sekali tidak ngilu berlebihan.",
  },
  {
    headline: "Kontrol rapi & progres cepat",
    name: "Andi Kurniawan",
    treatment: "Behel 18 bulan",
    text: "Konsultasinya jelas sejak hari pertama, biaya transparan, dan tiap jadwal kontrol selalu diingatkan via WhatsApp.",
  },
  {
    headline: "Anak tidak takut lagi ke dokter gigi",
    name: "Maria Ulfa",
    treatment: "Perawatan gigi anak",
    text: "Anak saya yang tadinya selalu menangis kalau diajak periksa gigi sekarang malah tenang dan senang. Ruangannya bersih dan dokternya sabar.",
  },
  {
    headline: "Hasil natural & penjelasan jujur",
    name: "Devi Anggraini",
    treatment: "Veneer & tambal estetik",
    text: "Dari konsultasi sampai hasil akhir semuanya transparan tanpa paksaan tindakan. Warna tambalannya menyatu alami.",
  },
];

export const smileResult = {
  label: "Bleaching & scaling",
  note: "Ilustrasi hasil perawatan. Hasil nyata dapat berbeda pada tiap pasien.",
  image:
    "https://images.unsplash.com/photo-1679136287096-cb864ebf9b10?q=80&w=1400&auto=format&fit=crop",
};

export const branches = [
  {
    name: "Klinik Pratama Kata Gigi Banjarmasin",
    shortName: "Banjarmasin",
    address: "Jl. Perdagangan No. 2, RT.23, Alalak Utara, Banjarmasin Utara",
    hours: "Senin – Sabtu · 09.00 – 20.30 WITA",
    phone: "+62 821-7775-5795",
    waHref:
      "https://wa.me/6282177755795?text=Halo%20Admin%20Kata%20Gigi%20Banjarmasin%2C%20saya%20ingin%20reservasi%20jadwal%20periksa.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Klinik%20Pratama%20Kata%20Gigi%20Jl.%20Perdagangan%20No.2%20Banjarmasin",
    main: true,
  },
  {
    name: "Kata Gigi Banjarbaru (Loktabat)",
    shortName: "Banjarbaru · Loktabat",
    address: "Jl. STM, Loktabat Utara, Kec. Banjarbaru Utara, Kota Banjarbaru",
    hours: "Senin – Sabtu · 09.00 – 21.00 WITA",
    phone: "+62 821-5618-8789",
    waHref:
      "https://wa.me/6282156188789?text=Halo%20Admin%20Kata%20Gigi%20Banjarbaru%20(Loktabat)%2C%20saya%20ingin%20reservasi%20jadwal%20periksa.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kata%20Gigi%20Jalan%20STM%20Loktabat%20Utara%20Banjarbaru",
  },
];

export const bookingOptions = [
  "Konsultasi & scaling",
  "Tambal gigi",
  "Behel / ortodonti",
  "Bleaching / veneer",
  "Pencabutan / implan",
  "Gigi anak",
  "Gigi palsu & mahkota",
  "Sakit gigi darurat",
];

export const faqs = [
  {
    q: "Apakah perlu reservasi dulu atau bisa langsung datang?",
    a: "Bisa walk-in, namun kami menyarankan reservasi via WhatsApp agar Anda mendapat slot prioritas tanpa perlu menunggu lama di klinik.",
  },
  {
    q: "Apakah perawatan gigi terasa sakit?",
    a: "Tindakan menggunakan anestesi modern dan teknik minimal invasif yang lembut, sehingga jauh lebih nyaman baik untuk dewasa maupun anak-anak.",
  },
  {
    q: "Berapa biaya scaling dan konsultasi awal?",
    a: "Konsultasi dan rencana perawatan gratis bagi pasien baru. Scaling mulai Rp 99 ribu sesuai kondisi karang gigi, dan estimasi biaya selalu disampaikan di awal.",
  },
  {
    q: "Metode pembayaran apa saja yang diterima?",
    a: "Tersedia tunai, transfer bank, QRIS, kartu debit, dan kartu kredit. Kami juga menyiapkan kuitansi serta resume medis resmi untuk klaim asuransi.",
  },
  {
    q: "Apakah aman untuk anak-anak dan ibu hamil?",
    a: "Sangat aman. Tersedia dokter gigi anak serta protokol khusus ibu hamil. Cukup informasikan kondisi Anda saat reservasi.",
  },
  {
    q: "Di mana lokasi cabang Kata Gigi?",
    a: "Kata Gigi hadir di dua lokasi: Banjarmasin (Jl. Perdagangan No. 2, Alalak Utara, Senin–Sabtu 09.00–20.30 WITA) dan Banjarbaru (Jl. STM, Loktabat Utara, Senin–Sabtu 09.00–21.00 WITA).",
  },
];
