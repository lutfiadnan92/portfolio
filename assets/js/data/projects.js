export const projects = [
  {
    id: "motomesh",
    title: "Motomesh",
    repoPath: "github.com/lutfiadnan92/motomesh",
    githubUrl: "https://github.com/lutfiadnan92/motomesh",
    liveDemo: "https://lutfiadnan92.github.io/motomesh/",
    category: "Web Application",
    screenshot: new URL(
      "motomesh.gif",
      new URL("../../images/", import.meta.url),
    ).href,
    description:
      "Platform web interaktif untuk manajemen dan eksplorasi informasi otomotif/komunitas dengan antarmuka modern yang responsif.",
    fullDescription:
      "Motomesh adalah aplikasi berbasis web yang dirancang untuk memudahkan pengguna mengakses data, katalog, serta interaksi seputar dunia otomotif dengan tampilan antarmuka yang bersih dan responsif di berbagai ukuran layar.",
    features: [
      "Antarmuka responsif (Desktop & Mobile)",
      "Pencarian & filter data cepat",
      "Struktur komponen modular",
      "Optimasi performa halaman",
    ],
    tags: ["JavaScript", "HTML/CSS", "Web UI", "Responsive"],
  },
  {
    id: "kalkulator-zakat",
    title: "Kalkulator Zakat",
    repoPath: "github.com/lutfiadnan92/kalkulator-zakat",
    githubUrl: "https://github.com/lutfiadnan92/kalkulator-zakat",
    liveDemo: "https://lutfiadnan92.github.io/kalkulator-zakat/",
    category: "FinTech / Utility",
    screenshot: new URL(
      "kalkulator-zakat.png",
      new URL("../../images/", import.meta.url),
    ).href,
    description:
      "Aplikasi kalkulator perhitungan zakat (penghasilan, maal, emas) otomatis sesuai standar nisab dengan tampilan yang mudah dipahami.",
    fullDescription:
      "Kalkulator Zakat membantu pengguna menghitung kewajiban zakat secara akurat dan instan berdasarkan parameter penghasilan bulanan/tahunan, harta simpanan, maupun acuan harga emas terkini.",
    features: [
      "Perhitungan Zakat Penghasilan & Maal",
      "Validasi otomatis batas Nisab",
      "Format mata uang Rupiah real-time",
      "UI bersih & ramah pengguna",
    ],
    tags: ["JavaScript", "Logic Calculation", "Tailwind/CSS", "Web App"],
  },
  {
    id: "absensi",
    title: "Sistem Absensi",
    repoPath: "github.com/lutfiadnan92/absensi",
    githubUrl: "https://github.com/lutfiadnan92/absensi",
    liveDemo: "https://lutfiadnan92.github.io/absensi/",
    category: "HR & Management",
    screenshot: new URL(
      "absensi.gif",
      new URL("../../images/", import.meta.url),
    ).href,
    description:
      "Aplikasi pencatatan kehadiran (check-in/check-out) dan rekapitulasi laporan absensi karyawan/anggota secara digital.",
    fullDescription:
      "Sistem Absensi digital yang mempermudah pencatatan waktu kehadiran harian, pemantauan status kehadiran, serta pengelolaan riwayat absensi dengan alur kerja yang praktis dan terstruktur.",
    features: [
      "Pencatatan Check-in & Check-out",
      "Dashboard rekapitulasi kehadiran",
      "Manajemen data pengguna/karyawan",
      "Tampilan tabel & status real-time",
    ],
    tags: ["Fullstack", "JavaScript", "CRUD System", "Dashboard"],
  },
];
