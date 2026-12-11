// ============================================================
//  SEMUA ISI WEBSITE ADA DI FILE INI.
// ============================================================

export const profile = {
  name: "Ahmad Fahmirifa Fahrurozi",
  shortName: "Fahmi",
  headline: "AI Engineer & Security Developer",
  intro:
    "Mahasiswa Informatika UIN Sultan Maulana Hasanuddin Banten. Saya mereplikasi riset deep learning untuk citra medis, membangun toolkit keamanan jaringan, dan menyusun systematic literature review.",
  location: "Serang, Indonesia",
  email: "ahmadfahmirifafahruroji@gmail.com",
  campusEmail: "241730025.ahmadfahmirifafahrurozi@uinbanten.ac.id",
  github: "https://github.com/fahmirifaa",
  linkedin: "https://www.linkedin.com/in/ahmad-fahmirifa-fahrurozi-93697843b/",
  cv: "cv-fahmi.pdf",
  photo: "foto.jpg",
  figureCaption: "Ahmad Fahmirifa Fahrurozi — Informatika, UIN Sultan Maulana Hasanuddin Banten.",
};

export const nav = [
  { label: "Tentang", href: "#about" },
  { label: "Keahlian", href: "#skills" },
  { label: "Proyek", href: "#projects" },
  { label: "Publikasi", href: "#publications" },
  { label: "Riwayat", href: "#journey" },
  { label: "Kontak", href: "#contact" },
];

export const about = {
  paragraphs: [
    "Saya tertarik pada kecerdasan buatan, terutama deep learning untuk citra medis: klasifikasi tumor otak, kompresi mamografi MIAS, dan ultrasound BUSI.",
    "Saya juga membangun aplikasi keamanan jaringan. CyberHunt berjalan sebagai desktop PySide6, CLI, dan Android Flutter untuk port scanning, audit TLS/HTTP, korelasi CVE, serta skor risiko A–F.",
    "Kegiatan lain: mereplikasi paper, menulis laporan ilmiah, dan membangun pipeline Python untuk systematic literature review. Saat ini saya terbuka untuk kesempatan magang.",
  ],
  facts: [
    { label: "Kampus", value: "UIN Sultan Maulana Hasanuddin Banten" },
    { label: "Program", value: "Informatika (S1)" },
    { label: "Fokus", value: "AI, keamanan jaringan, citra medis" },
    { label: "Bahasa", value: "Indonesia, Inggris (Pre-Intermediate)" },
  ],
};

// level = estimasi pribadi (0–100), bukan sertifikasi resmi.
export const skillGroups = [
  {
    title: "Kecerdasan buatan",
    items: [
      { name: "Python (PyTorch, TensorFlow/Keras)", level: 85 },
      { name: "Deep learning & citra medis", level: 80 },
      { name: "Machine learning: klasifikasi & clustering", level: 78 },
      { name: "Replikasi paper & penulisan ilmiah", level: 85 },
    ],
    proof: [
      { label: "Kurva akurasi tumor", slug: "tumor-otak", image: "project-tumor.png" },
      { label: "Perbandingan MIAS", slug: "mias-busi", image: "project-mias.png" },
    ],
  },
  {
    title: "Keamanan & aplikasi",
    items: [
      { name: "Tool keamanan jaringan", level: 82 },
      { name: "PySide6", level: 76 },
      { name: "Flutter", level: 70 },
      { name: "React & Framer Motion", level: 74 },
    ],
    proof: [{ label: "Tampilan CyberHunt", slug: "portguard", image: "project-portguard.png" }],
  },
  {
    title: "Riset & pendukung",
    items: [
      { name: "Pipeline SLR & diagram PRISMA", level: 85 },
      { name: "Penulisan ilmiah", level: 82 },
      { name: "Git & GitHub", level: 75 },
      { name: "LaTeX / Markdown", level: 70 },
    ],
    proof: [{ label: "Diagram PRISMA SLR", slug: "slr", image: "project-slr.png" }],
  },
  {
    title: "Perkantoran & teknis",
    items: [
      { name: "Microsoft Word", level: 90 },
      { name: "Microsoft Excel", level: 85 },
      { name: "Microsoft PowerPoint", level: 80 },
      { name: "Troubleshooting dasar perangkat", level: 72 },
    ],
  },
];

export const categories = [
  { id: "all", label: "Semua" },
  { id: "ml", label: "Machine learning" },
  { id: "security", label: "Keamanan" },
  { id: "research", label: "Riset" },
  { id: "apps", label: "Aplikasi" },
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
    image: "project-tumor-brain.png",
    imageAlt: "Contoh citra MRI otak hasil augmentasi data untuk klasifikasi tumor",
    description:
      "Replikasi studi dengan ResNet34 dan MobileNetV2 pada dataset Kaggle 4 kelas. Akurasi replikasi 95,58% (MobileNetV2) dan 94,19% (ResNet34), dibanding paper acuan 99,66%. Laporan lengkap memuat grafik, confusion matrix, dan model hasil latih.",
    tags: ["ResNet34", "MobileNetV2", "PyTorch", "Citra medis"],
    result: "Akurasi replikasi 95,58% (MobileNetV2) dan 94,19% (ResNet34), dengan laporan lengkap berisi grafik, confusion matrix, dan model hasil latih.",
    github: "",
    demo: "",
  },
  {
    slug: "mias-busi",
    title: "Kompresi mamografi MIAS",
    type: "Riset citra medis",
    category: "ml",
    image: "project-mias.png",
    imageAlt: "Perbandingan citra mamografi MIAS sebelum dan sesudah kompresi",
    description:
      "Kompresi dan rekonstruksi citra mamografi MIAS dengan metode klasik dan hybrid. Bukan alat diagnosis — fokusnya pada rasio kompresi dan kualitas rekonstruksi.",
    tags: ["Citra medis", "Kompresi", "MIAS", "Python"],
    result: "Pada 65 citra MIAS: rasio kompresi rata-rata 4,12x (2,08–7,16) dan PSNR rata-rata 60,89 dB (57,88–63,54).",
    github: "",
    demo: "",
  },
  {
    slug: "churn",
    title: "Prediksi & segmentasi customer churn",
    type: "Replikasi paper · machine learning",
    category: "ml",
    image: "project-churn.png",
    imageAlt: "Grafik ROC hasil eksperimen churn dengan SMOTE",
    description:
      "Replikasi paper churn: EDA, perbandingan SMOTE dan tanpa SMOTE, klasifikasi, serta clustering profil pelanggan. Hasil dibandingkan terhadap Tabel 8 dan Tabel 9 paper.",
    tags: ["Python", "SMOTE", "Clustering", "ROC"],
    result: "F1 terbaik 63,28 (SMOTE) vs 63,11 di paper; AUC 84,43. Klaster optimal K=3, dengan Cluster 1 memiliki probabilitas churn 59,12%.",
    github: "",
    demo: "",
  },
  {
    slug: "busi",
    title: "Kompresi citra ultrasound BUSI",
    type: "Riset citra medis",
    category: "ml",
    image: "project-busi.png",
    imageAlt: "Perbandingan citra ultrasound BUSI sebelum dan sesudah kompresi",
    description:
      "Kompresi dan rekonstruksi citra ultrasound payudara BUSI, dengan evaluasi per kelas, distribusi data, dan contoh hasil rekonstruksi.",
    tags: ["BUSI", "Kompresi", "Citra medis", "Python"],
    result: "780 baris evaluasi. PSNR rata-rata 59,16 dB (58,92–61,43) dengan mode lossless.",
    github: "",
    demo: "",
  },
  {
    slug: "plant-disease",
    title: "Klasifikasi penyakit tanaman",
    type: "Eksperimen deep learning",
    category: "ml",
    image: "project-plant.png",
    imageAlt: "Confusion matrix model RM2 pada data uji 38 kelas PlantVillage",
    description:
      "Optimasi hyperparameter EfficientNetB0 dengan Random Search pada dataset PlantVillage: 38 kelas, lebih dari 54.000 citra. Membandingkan model baseline (RM1) dan model tuned (RM2).",
    tags: ["EfficientNetB0", "TensorFlow", "PlantVillage", "Random Search"],
    result: "RM1 baseline mencapai akurasi 99,40% (F1 99,40%); RM2 hasil tuning 82,81% (F1 84,02%). Confusion matrix RM2 pada data uji menunjukkan kelas tomat yang mirip paling sering tertukar.",
    github: "",
    demo: "",
  },
  {
    slug: "cifar10",
    title: "Eksperimen CNN CIFAR-10",
    type: "Tugas preprocessing",
    category: "ml",
    image: "project-cifar.png",
    imageAlt: "Grafik perbandingan validasi empat konfigurasi CNN CIFAR-10",
    description:
      "Empat konfigurasi CNN A–D untuk mempelajari pengaruh augmentasi dan regularisasi terhadap overfitting pada CIFAR-10.",
    tags: ["CNN", "CIFAR-10", "Augmentasi", "PyTorch"],
    result: "Konfigurasi D (train80 + augmentasi + regularisasi) mencapai val accuracy 0,520 dan macro F1 0,514 dengan gap train-val 0,066.",
    github: "",
    demo: "",
  },
  {
    slug: "fraud",
    title: "Replikasi deteksi fraud unsupervised",
    type: "Replikasi paper",
    category: "ml",
    image: "project-fraud.png",
    imageAlt: "Kurva ROC dan hasil evaluasi replikasi fraud detection IEEE-CIS",
    description:
      "Replikasi jurnal deteksi fraud IEEE-CIS dengan pendekatan unsupervised dan adversarial robustness toolkit (ART) melalui lima notebook bertahap.",
    tags: ["IEEE-CIS", "ART", "Unsupervised", "Kaggle"],
    result: "5 notebook bertahap: pemodelan unsupervised, evaluasi ROC, dan analisis robustness dengan ART.",
    github: "",
    demo: "",
  },
  {
    slug: "slr",
    title: "Pipeline systematic literature review",
    type: "Tugas Metode Penelitian",
    category: "research",
    image: "project-slr.png",
    imageAlt: "Diagram PRISMA systematic literature review klasifikasi citra medis",
    description:
      "Skrip Python untuk pengambilan literatur, screening, ekstraksi data, dan diagram PRISMA. 132 record disaring menjadi 21 studi yang dimasukkan, dengan 95 baris ekstraksi data, lalu disusun menjadi draf SLR.",
    tags: ["Python", "SLR", "PRISMA"],
    result: "132 record disaring menjadi 21 studi terpilih, menghasilkan 95 baris ekstraksi data, diagram PRISMA, dan draf SLR.",
    github: "",
    demo: "",
  },
  {
    slug: "literature-mapping",
    title: "Literature mapping & makalah replikasi",
    type: "Dokumen riset",
    category: "research",
    image: "project-litmap.png",
    imageAlt: "Peta literatur optimasi hyperparameter EfficientNetB0",
    description:
      "Dokumen pemetaan literatur untuk optimasi hyperparameter EfficientNetB0, studi replikasi, dan review jurnal terkait kecerdasan buatan.",
    tags: ["Literature mapping", "EfficientNetB0", "Penulisan ilmiah"],
    result: "3 dokumen utama: Replikasi Jurnal Kecerdasan Buatan, Literature Mapping Optimasi Hyperparameter EfficientNetB0, dan Studi Replikasi.",
    github: "",
    demo: "",
  },
  {
    slug: "perpustakaan-digital",
    title: "Perpustakaan Digital",
    type: "Aplikasi desktop",
    category: "apps",
    image: "project-perpus.png",
    imageAlt: "Tampilan treeview aplikasi perpustakaan digital",
    description:
      "Aplikasi perpustakaan desktop dengan Python dan Tkinter: pengelolaan buku berbasis treeview, cetak laporan, serta pengiriman email dan WhatsApp.",
    tags: ["Python", "Tkinter", "Treeview", "CRUD"],
    result: "Alur lengkap: cetak laporan, treeview, tambah buku, node buku, kirim email, dan kirim WA.",
    github: "",
    demo: "",
  },
];

// Urutan riwayat dari pengalaman paling awal ke yang terbaru.
export const timeline = [
  {
    type: "Pendidikan tinggi",
    title: "Mahasiswa Informatika, UIN Sultan Maulana Hasanuddin Banten",
    period: "2024 – sekarang",
    description: "Fakultas Sains dan Teknologi. Fokus pada kecerdasan buatan, keamanan jaringan, dan citra medis.",
  },
  {
    type: "Organisasi",
    title: "Anggota Departemen Pemberdayaan Aparatur Organisasi, HMPS Informatika",
    period: "2025",
    description: "Terlibat dalam kegiatan organisasi, pengembangan anggota, dan kerja kolaboratif bersama tim departemen.",
  },
  {
    type: "Organisasi",
    title: "Kepala Departemen Pemberdayaan Aparatur Organisasi, HMPS Informatika",
    period: "2026",
    description: "Memimpin program pemberdayaan anggota dan membantu mengoordinasikan kegiatan departemen.",
  },
];

export const publications = [
  {
    slug: "jati-distance-bounding-2026",
    title:
      "Integrasi Konstanta Relativistik Kecepatan Cahaya dalam Protokol Distance-Bounding untuk Mitigasi Relay Attack pada Keamanan Data Kritis Berbasis Simulasi",
    journal: "JATI (Jurnal Mahasiswa Teknik Informatika)",
    volume: "Vol. 10, No. 2",
    date: "April 2026",
    pages: "hlm. 2018–2022",
    authors: "Achmad Maulana, Ahmad Fahmirifa Fahrurozi, Raihan Khairul Annas, Rio Gunawan, Ahza Zulfi Afif",
    pdf: "publications/jati-distance-bounding-2026.pdf",
    url: "https://ahmadfahmirifafahrurozi.web.id/publications/jati-distance-bounding-2026.pdf",
    image: "",
    imageAlt: "",
    description:
      "Penelitian ini mengusulkan model keamanan data berbasis protokol distance-bounding dengan memanfaatkan batas kecepatan cahaya sebagai lapisan verifikasi fisika. Melalui simulasi komputasional, pendekatan ini menunjukkan bahwa pengukuran Round-Trip Time (RTT) dapat membedakan akses pengguna legal dari serangan relay attack tanpa memerlukan analisis kriptografi yang kompleks. Hasil penelitian menambah lapisan keamanan fisika pada sistem autentikasi jaringan modern, khususnya untuk IoT dan sistem kritis.",
  },
];

export const certifications = [
  {
    name: "Intelligent by Design: Build an AI Agent",
    issuer: "IBM SkillsBuild",
    issued: "05 Agu 2026",
    credentialId: "ALM-COURSE_3946359",
    url: "https://skills.yourlearning.ibm.com/certificate/share/d98cabe164ewogICJsZWFybmVyQ05VTSIgOiAiODQyMjkyMVJFRyIsCiAgIm9iamVjdElkIiA6ICJBTE0tQ09VUlNFXzM5NDYzNTkiLAogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIKfQ854f6e4a3d-10",
    image: "certs/cert-ibm-agent.png",
  },
  {
    name: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    issued: "04 Agu 2026",
    credentialId: "ALM-COURSE_4058915",
    url: "",
    image: "certs/cert-ibm-llm.png",
  },
  {
    name: "Lab: Troubleshoot Your Code Using IBM Bob",
    issuer: "IBM SkillsBuild",
    issued: "04 Agu 2026",
    credentialId: "ALM-COURSE_4071307",
    url: "",
    image: "certs/cert-ibm-bob.png",
  },
  {
    name: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia",
    issued: "04 Jun 2026",
    expires: "04 Jun 2029",
    credentialId: "4EXG1G49DPRL",
    url: "https://www.dicoding.com/certificates/4EXG1G49DPRL",
    image: "certs/cert-dicoding-java.png",
  },
  {
    name: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    issued: "04 Jun 2026",
    expires: "04 Jun 2029",
    credentialId: "53XE1GNNVZRN",
    url: "https://www.dicoding.com/certificates/53XE1GNNVZRN",
    image: "certs/cert-dicoding-solid.png",
  },
  {
    name: "Pemrograman Dart Dasar",
    issuer: "ID-Networkers (IDN.ID)",
    issued: "04 Jun 2026",
    expires: "04 Jun 2029",
    credentialId: "IDN-1780578751-4210-66477",
    url: "https://lms.idn.id/cert-verification",
    image: "certs/cert-idn-dart.png",
  },
  {
    name: "Simulasi Jaringan dengan PNETlab",
    issuer: "ID-Networkers (IDN.ID)",
    issued: "14 Des 2025",
    expires: "14 Des 2028",
    credentialId: "IDN-1765671957-4357-66477",
    url: "https://lms.idn.id/cert-verification",
    image: "certs/cert-idn-pnetlab.png",
  },
  {
    name: "Belajar Linux dari Nol",
    issuer: "ID-Networkers (IDN.ID)",
    issued: "18 Okt 2025",
    expires: "18 Okt 2028",
    credentialId: "IDN-1760757387-11033-66477",
    url: "https://lms.idn.id/cert-verification",
    image: "certs/cert-idn-linux.png",
  },
  {
    name: "Belajar Cyber Security dari Nol",
    issuer: "ID-Networkers (IDN.ID)",
    issued: "16 Okt 2025",
    expires: "16 Okt 2028",
    credentialId: "IDN-1760614680-13888-66477",
    url: "https://lms.idn.id/cert-verification",
    image: "certs/cert-idn-cyber.png",
  },
  {
    name: "Webinar: Pengembangan dan Pemanfaatan Repository Ilmiah",
    issuer: "Politeknik ATI Makassar",
    issued: "Jul 2025",
    credentialId: "B/2410/Wb-239/BPSDMI/ATI-Makassar/PST/VII/2025",
    url: "",
    image: "certs/cert-ati.png",
  },
];
