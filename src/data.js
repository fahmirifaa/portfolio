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
    proof: [{ label: "Diagram PRISMA SLR", slug: "slr", image: "project-slr.png" }],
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
    result: "37 file output. F1 terbaik 63,28 (SMOTE) vs 63,11 di paper; AUC 84,43. Klaster optimal K=3, dengan Cluster 1 memiliki probabilitas churn 59,12%.",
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
    result: "11 file output dan 780 baris evaluasi. PSNR rata-rata 59,16 dB (58,92–61,43) dengan mode lossless.",
    github: "",
    demo: "",
  },
  {
    slug: "plant-disease",
    title: "Klasifikasi penyakit tanaman",
    type: "Eksperimen deep learning",
    category: "ml",
    image: "project-plant.svg",
    imageAlt: "Ringkasan enam notebook klasifikasi penyakit tanaman dengan EfficientNetB0",
    description:
      "Eksperimen EfficientNetB0 dengan TensorFlow/Keras pada dataset PlantVillage. preprocessing, augmentation, early stopping, dan learning-rate scheduling.",
    tags: ["EfficientNetB0", "TensorFlow", "PlantVillage"],
    result: "6 notebook variasi Colab/Kaggle berisi kode dan eksperimen. Belum ada folder outputs final — statusnya kode + eksperimen.",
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
    imageAlt: "Slide hasil replikasi fraud detection IEEE-CIS",
    description:
      "Replikasi jurnal deteksi fraud IEEE-CIS dengan pendekatan unsupervised dan adversarial robustness toolkit (ART) melalui lima notebook bertahap.",
    tags: ["IEEE-CIS", "ART", "Unsupervised", "Kaggle"],
    result: "5 notebook bertahap. Bukti hasil diambil dari Presentasi_Replikasi_Fraud_Unsupervised.pptx; output notebook tidak tersimpan.",
    github: "",
    demo: "",
  },
  {
    slug: "ai-lab",
    title: "Eksperimen AI lintas domain",
    type: "Notebook eksperimen",
    category: "ml",
    image: "project-ai-lab.png",
    imageAlt: "Output visualisasi notebook retinal OCT dari koleksi eksperimen AI",
    description:
      "Kumpulan notebook TF-IDF teks, YAMNet audio, MobileNetV2, retinal OCT, Kvasir-SEG, dan pneumothorax. Sebagian tereksekusi, sebagian masih percobaan.",
    tags: ["TF-IDF", "YAMNet", "MobileNetV2", "Kvasir"],
    result: "Notebook tereksekusi untuk retinal OCT (14 output), Kvasir-SEG (1.000 gambar), dan deteksi GPU Tesla T4. Beberapa training berhenti error atau belum selesai.",
    github: "",
    demo: "",
  },
  {
    slug: "slr",
    title: "Pipeline systematic literature review",
    type: "Tugas Metode Penelitian",
    category: "research",
    image: "project-slr.png",
    imageAlt: "Diagram PRISMA dari dokumen SLR deep learning klasifikasi citra medis",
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
    imageAlt: "Gambar dari dokumen Literature Mapping Optimasi Hyperparameter EfficientNetB0",
    description:
      "Dokumen pemetaan literatur untuk optimasi hyperparameter EfficientNetB0, studi replikasi, dan review jurnal terkait kecerdasan buatan.",
    tags: ["Literature mapping", "EfficientNetB0", "Penulisan ilmiah"],
    result: "3 dokumen utama: Replikasi Jurnal Kecerdasan Buatan, Literature Mapping Optimasi Hyperparameter EfficientNetB0, dan Studi Replikasi.",
    github: "",
    demo: "",
  },
  {
    slug: "flutter-todolist",
    title: "Flutter TodoList",
    type: "Aplikasi mobile",
    category: "apps",
    image: "project-todolist.svg",
    imageAlt: "Ringkasan aplikasi Flutter TodoList dengan Isar database dan fitur streak",
    description:
      "Aplikasi todo berbasis Flutter dengan clean architecture, database lokal Isar, notifikasi, provider, router, tema, statistik, streak, tag, dan sub-task.",
    tags: ["Flutter", "Dart", "Isar", "Clean architecture"],
    result: "71 file Dart dengan fitur lengkap. Belum ada APK release — statusnya project kode.",
    github: "",
    demo: "",
  },
  {
    slug: "flutter-wisata",
    title: "Flutter App Wisata",
    type: "Aplikasi mobile",
    category: "apps",
    image: "project-wisata.jpg",
    imageAlt: "Foto aset destinasi Kawah Putih dari proyek Flutter App Wisata",
    description:
      "Aplikasi katalog wisata dengan aset foto destinasi seperti Ranca Upas, Jalan Asia Afrika, Bosscha, Kawah Putih, Museum Geologi, dan floating market.",
    tags: ["Flutter", "Dart", "UI", "Aset wisata"],
    result: "Aset gambar destinasi dan build dill 42 MB tersedia. Belum ada APK final.",
    github: "",
    demo: "",
  },
  {
    slug: "pbo-netbeans",
    title: "Praktikum PBO NetBeans",
    type: "Java desktop",
    category: "apps",
    image: "project-pbo.svg",
    imageAlt: "Ringkasan 15 folder praktikum PBO NetBeans dengan output CSV dan SQL",
    description:
      "Kumpulan praktikum Pemrograman Berorientasi Objek using NetBeans: GUI JDBC, CRUD application, file handling, dan e-commerce desktop.",
    tags: ["Java", "NetBeans", "JDBC", "SQL"],
    result: "15 folder praktikum dengan output produk.dat, produk.csv, mahasiswa.csv, laporan_produk.csv, serta skrip SQL e-commerce dan login.",
    github: "",
    demo: "",
  },
  {
    slug: "perpustakaan-digital",
    title: "Perpustakaan Digital",
    type: "Aplikasi desktop",
    category: "apps",
    image: "project-perpus.png",
    imageAlt: "Screenshot tampilan treeview aplikasi perpustakaan digital",
    description:
      "Aplikasi perpustakaan desktop dengan Python dan Tkinter: pengelolaan buku berbasis treeview, cetak laporan, serta pengiriman email dan WhatsApp.",
    tags: ["Python", "Tkinter", "Treeview", "CRUD"],
    result: "6 screenshot bukti: cetak laporan, treeview, tambah buku, node buku, kirim email, dan kirim WA.",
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

export const certifications = [
  {
    name: "Intelligent by Design: Build an AI Agent",
    issuer: "IBM",
    year: "2026",
    url: "https://skills.yourlearning.ibm.com/certificate/share/d98cabe164ewogICJsZWFybmVyQ05VTSIgOiAiODQyMjkyMVJFRyIsCiAgIm9iamVjdElkIiA6ICJBTE0tQ09VUlNFXzM5NDYzNTkiLAogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIKfQ854f6e4a3d-10",
  },
  { name: "Introduction to Large Language Model", issuer: "IBM", year: "2026", url: "" },
  { name: "Lab: Troubleshoot Your Code Using IBM Bob", issuer: "IBM", year: "2026", url: "" },
  { name: "Memulai Pemrograman Dengan Java", issuer: "Dicoding Indonesia", year: "2026", url: "" },
  { name: "Belajar Prinsip Pemrograman SOLID", issuer: "Dicoding Indonesia", year: "2026", url: "" },
  { name: "Pemrograman Dart Dasar", issuer: "ID-Networkers (IDN.ID)", year: "2026", url: "" },
  {
    name: "Webinar: Pengembangan dan Pemanfaatan Repository Ilmiah",
    issuer: "Politeknik ATI Makassar",
    year: "2025",
    url: "",
  },
];
