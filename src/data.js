// ============================================================
//  SEMUA ISI WEBSITE ADA DI FILE INI.
// ============================================================

export const profile = {
  name: "Ahmad Fahmirifa Fahrurozi",
  shortName: "Fahmi",
  headline: "AI Engineer & Security Developer.",
  intro:
    "Mahasiswa Informatika UIN Sultan Maulana Hasanuddin Banten. Saya mereplikasi riset deep learning untuk citra medis, membangun toolkit keamanan jaringan, dan menyusun systematic literature review.",
  location: "Serang, Indonesia",
  email: "ahmadfahmirifafahruroji@gmail.com",
  github: "https://github.com/fahmirifaa",
  linkedin: "",
  cv: "cv-fahmi.pdf",
  photo: "foto.jpg",
  figureCaption: "Ahmad Fahmirifa Fahrurozi — Informatika, UIN Sultan Maulana Hasanuddin Banten.",
};

export const nav = [
  { label: "Tentang", href: "#about" },
  { label: "Keahlian", href: "#skills" },
  { label: "Proyek", href: "#projects" },
  { label: "Riwayat", href: "#journey" },
  { label: "Kontak", href: "#contact" },
];

export const about = {
  paragraphs: [
    "Saya tertarik pada kecerdasan buatan, terutama deep learning untuk citra medis: klasifikasi tumor otak, kompresi mamografi MIAS, dan ultrasound BUSI.",
    "Saya juga membangun aplikasi keamanan jaringan. PortGuard/CyberHunt berjalan sebagai desktop PySide6, CLI, dan Android Flutter untuk port scanning, audit TLS/HTTP, korelasi CVE, serta skor risiko A–F.",
    "Kegiatan lain: mereplikasi paper, menulis laporan ilmiah, dan membangun pipeline Python untuk systematic literature review. Saat ini saya terbuka untuk kesempatan magang.",
  ],
  facts: [
    { label: "Kampus", value: "UIN Sultan Maulana Hasanuddin Banten" },
    { label: "Program", value: "Informatika (S1)" },
    { label: "Fokus", value: "AI, keamanan jaringan, citra medis" },
    { label: "Bahasa", value: "Indonesia, Inggris (Pre-Intermediate)" },
  ],
};

export const skillGroups = [
  {
    title: "Kecerdasan buatan",
    items: [
      "Python (PyTorch, TensorFlow/Keras)",
      "Deep learning & citra medis",
      "Machine learning: klasifikasi & clustering",
      "Replikasi paper & penulisan ilmiah",
    ],
    proof: [
      { label: "Kurva akurasi tumor", slug: "tumor-otak", image: "project-tumor.png" },
      { label: "Perbandingan MIAS", slug: "mias-busi", image: "project-mias.png" },
    ],
  },
  {
    title: "Keamanan & aplikasi",
    items: ["Tool keamanan jaringan", "PySide6", "Flutter", "React & Framer Motion"],
    proof: [{ label: "Tampilan CyberHunt", slug: "portguard", image: "project-portguard.png" }],
  },
  {
    title: "Riset & pendukung",
    items: ["Pipeline SLR & diagram PRISMA", "Penulisan ilmiah", "Git & GitHub", "Microsoft Word & Excel"],
    proof: [{ label: "Diagram PRISMA", slug: "slr", image: "project-slr.svg" }],
  },
];

export const categories = [
  { id: "all", label: "Semua" },
  { id: "ml", label: "Machine learning" },
  { id: "security", label: "Keamanan" },
  { id: "research", label: "Riset" },
];

// Kosongkan "github" atau "demo" (dengan "") jika tidak ada. Tombolnya otomatis hilang.
export const projects = [
  {
    slug: "portguard",
    title: "CyberHunt",
    type: "Aplikasi desktop, CLI, dan Android",
    category: "security",
    image: "project-portguard.png",
    imageAlt: "Ilustrasi alur kerja CyberHunt: target, scan, analisis, skor risiko, laporan",
    description:
      "Network scanner dan security toolkit: TCP connect scan paralel, UDP probe, audit TLS/HTTP, korelasi CVE, dan skor risiko A–F. Laporan bisa diekspor ke HTML, PDF, CSV, JSON, dan Nmap XML; hasil build berupa .exe dan APK.",
    tags: ["Python", "PySide6", "Flutter", "CVE", "TLS/HTTP"],
    result: "16 tab utama aktif — 7 tab inti (Scanner, PCAP, Repeater, Crawler, Proxy, Decoder, Comparer) + 9 tab lanjutan (Dashboard, Security Analyzer, Intruder/Fuzzer, Traffic Monitor, Port Database, HTTP Inspector, Reports, Settings, Crypto Lab). Ekspor 5 format laporan dan build .exe + APK.",
    github: "",
    demo: "",
  },
  {
    slug: "tumor-otak",
    title: "Replikasi klasifikasi tumor otak (MRI)",
    type: "Replikasi paper",
    category: "ml",
    image: "project-tumor.png",
    imageAlt: "Grafik perbandingan akurasi model klasifikasi tumor otak",
    description:
      "Replikasi studi dengan ResNet34 dan MobileNetV2 pada dataset Kaggle 4 kelas. Akurasi replikasi 95,58% (MobileNetV2) dan 94,19% (ResNet34), dibanding paper acuan 99,66%. Laporan lengkap memuat grafik, confusion matrix, dan model hasil latih.",
    tags: ["ResNet34", "MobileNetV2", "PyTorch", "Citra medis"],
    result: "Akurasi replikasi 95,58% (MobileNetV2) dan 94,19% (ResNet34), dengan laporan lengkap berisi grafik, confusion matrix, dan model hasil latih.",
    github: "",
    demo: "",
  },
  {
    slug: "slr",
    title: "Pipeline systematic literature review",
    type: "Tugas Metode Penelitian",
    category: "research",
    image: "project-slr.svg",
    imageAlt: "Diagram alur PRISMA untuk pipeline systematic literature review",
    description:
      "Skrip Python untuk pengambilan literatur, screening, ekstraksi data, dan diagram PRISMA. 132 record disaring menjadi 21 studi yang dimasukkan, dengan 95 baris ekstraksi data, lalu disusun menjadi draf SLR.",
    tags: ["Python", "SLR", "PRISMA"],
    result: "132 record disaring menjadi 21 studi terpilih, menghasilkan 95 baris ekstraksi data, diagram PRISMA, dan draf SLR.",
    github: "",
    demo: "",
  },
  {
    slug: "mias-busi",
    title: "Kompresi citra medis MIAS & BUSI",
    type: "Riset citra medis",
    category: "ml",
    image: "project-mias.png",
    imageAlt: "Perbandingan citra mamografi MIAS sebelum dan sesudah kompresi",
    description:
      "Kompresi dan rekonstruksi citra mamografi MIAS serta ultrasound BUSI. Pada 65 citra MIAS, rasio kompresi rata-rata 4,12x dan PSNR rata-rata 60,89 dB.",
    tags: ["Citra medis", "Kompresi", "MIAS", "BUSI"],
    result: "Pada 65 citra MIAS: rasio kompresi rata-rata 4,12x dan PSNR rata-rata 60,89 dB.",
    github: "",
    demo: "",
  },
];

export const timeline = [
  {
    title: "Mahasiswa Informatika, UIN Sultan Maulana Hasanuddin Banten",
    period: "2024 – sekarang",
    description: "Fakultas Sains dan Teknologi. Fokus pada kecerdasan buatan, keamanan jaringan, dan citra medis.",
  },
  {
    title: "Kepala Departemen Pemberdayaan Aparatur Organisasi, HMPS Informatika",
    period: "2025",
    description: "Memimpin program pemberdayaan anggota bersama tim departemen.",
  },
  {
    title: "Anggota Departemen Pemberdayaan Aparatur Organisasi, HMPS Informatika",
    period: "2026",
    description: "Terus terlibat dalam kegiatan organisasi dan pengembangan anggota.",
  },
];
