/**
 * Data Halaman PROJECT & PROJECT DETAIL
 * Daftar proyek asli dari CV Firdinal Juliandre.
 */

export const projectsPageData = {
  headerTitle: "PROJECT",
  detailHeaderTitle: "PROJECT DETAIL",
  backgroundVideo: "assets/skills-bg.mp4",
  backgroundVideoWebm: "assets/skills-bg.webm",
  backgroundPoster: "assets/skills-bg-poster.webp",
  detailBackgroundVideo: "assets/makoto-wallpaper.mp4",
  detailBackgroundVideoWebm: "assets/makoto-wallpaper.webm",
  detailBackgroundPoster: "assets/makoto-wallpaper-poster.webp",
  defaultMetaBadge: "PORTFOLIO ARCHIVE // VERIFIED PROJECT",
  demoButtonLabel: "VIEW GITHUB",
  techStackHeading: "TECH STACK",
  specsHeading: "SPECIFICATIONS",
  specLabels: {
    status: "Status",
    category: "Kategori",
    year: "Periode"
  },
  projects: [
    {
      id: "1",
      numeral: "I",
      title: "REST API SISTEM KASIR",
      subtitle: "Clean Architecture Cashier REST API dengan Golang & Gin",
      metaBadge: "BACKEND ARCHITECTURE // GOLANG",
      tagline: "RESTful API Sistem Kasir Berbasis Golang, Gin Framework, dan Clean Architecture",
      desc1:
        "Mengembangkan layanan backend REST API untuk sistem kasir menggunakan bahasa pemrograman Golang dan Gin Framework yang dirancang untuk performa transaksi cepat dan terstruktur.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Menerapkan Clean Architecture dengan pemisahan layer Repository, Service, dan Controller untuk meningkatkan kemudahan pemeliharaan serta pengembangan, terintegrasi dengan database MySQL dan diuji secara menyeluruh menggunakan Postman.",
      tags: [
        "Golang",
        "Gin Framework",
        "Clean Architecture",
        "MySQL",
        "REST API",
        "Postman"
      ],
      status: "Completed",
      category: "Backend & REST API",
      year: "Juli – Sept 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "2",
      numeral: "II",
      title: "E-MEGO",
      subtitle: "Platform Manajemen Operasional & Booking — MEGO Hydrofarm",
      metaBadge: "OPERATIONAL PLATFORM // MEGO HYDROFARM",
      tagline: "Sistem Informasi Terpadu Pengelolaan Stok Hidroponik, Transaksi, dan Booking Edukasi",
      desc1:
        "Mengembangkan E-MEGO, platform manajemen operasional dan sistem informasi terpadu untuk mendukung digitalisasi proses bisnis pada MEGO Hydrofarm.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mengintegrasikan fitur pengelolaan stok produk hidroponik, pencatatan transaksi penjualan, serta sistem booking kunjungan edukasi ke dalam satu platform yang efisien, terstruktur, dan mudah dikelola.",
      tags: [
        "Web Application",
        "PHP / Laravel",
        "MySQL",
        "Inventory & POS",
        "Booking System"
      ],
      status: "Completed",
      category: "Operational Management Platform",
      year: "Mei 2025 – April 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "3",
      numeral: "III",
      title: "SISTEM INFORMASI KOPI AJOE",
      subtitle: "Aplikasi Android Optimalisasi Penjualan & Pemetaan GIS Outlet",
      metaBadge: "ANDROID & GIS // KOPI AJOE",
      tagline: "Sistem Informasi Optimalisasi Penjualan Berbasis Android dengan Integrasi GIS",
      desc1:
        "Mengembangkan sistem informasi optimalisasi penjualan berbasis Android untuk Kopi Ajoe yang terintegrasi dengan teknologi Geographic Information System (GIS).",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mendukung pemantauan dan visualisasi lokasi outlet, analisis penjualan, pengelolaan stok bahan baku, serta implementasi notifikasi stok minimum otomatis guna meningkatkan efisiensi operasional bisnis.",
      tags: [
        "Android",
        "Kotlin",
        "GIS Mapping",
        "REST API",
        "MySQL",
        "Stock Notification"
      ],
      status: "Completed",
      category: "Android & GIS Application",
      year: "Des 2025 – April 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "4",
      numeral: "IV",
      title: "SI PELATIHAN UMKM",
      subtitle: "Sistem Informasi Manajemen Pelatihan — UPTD BALATKOP",
      metaBadge: "E-GOVERNMENT // UPTD BALATKOP",
      tagline: "Platform Web Terintegrasi Pendaftaran Peserta, Penjadwalan, dan Pelaporan Pelatihan",
      desc1:
        "Mengembangkan sistem informasi manajemen pelatihan berbasis web untuk UPTD BALATKOP guna mendigitalisasi proses administrasi pelatihan UMKM.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mengelola alur pelatihan secara terintegrasi mulai dari pendaftaran peserta, pendataan instruktur, penjadwalan kelas, pengelolaan ruangan, hingga pembuatan laporan pelatihan yang lebih cepat dan terstruktur.",
      tags: [
        "Web Information System",
        "PHP / Laravel",
        "MySQL",
        "Admin Dashboard",
        "Reporting"
      ],
      status: "Completed",
      category: "Government Web System",
      year: "Des 2025 – April 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "5",
      numeral: "V",
      title: "LAPOR-SAMPAH",
      subtitle: "Aplikasi Android Pelaporan & Penjadwalan Pengelolaan Sampah",
      metaBadge: "MOBILE APP // ENVIRONMENTAL TECH",
      tagline: "Solusi Mobile Digitalisasi Pelaporan Sampah, Penjadwalan Angkut, dan Penugasan Petugas",
      desc1:
        "Mengembangkan aplikasi pelaporan pengelolaan sampah berbasis Android untuk mempermudah pelaporan masyarakat dan koordinasi operasional kebersihan secara digital.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mengimplementasikan fitur manajemen pengguna, penjadwalan pengangkutan sampah berkala, serta penugasan petugas lapangan untuk meningkatkan kecepatan tindak lanjut dan efisiensi operasional.",
      tags: [
        "Android",
        "Kotlin",
        "REST API",
        "MySQL",
        "Task Scheduling"
      ],
      status: "Completed",
      category: "Android Civic Application",
      year: "2023 – Mar 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "6",
      numeral: "VI",
      title: "ZIVANES",
      subtitle: "Sistem Manajemen Retail Multi-Cabang Terintegrasi",
      metaBadge: "RETAIL ERP // MULTI-CABANG",
      tagline: "Platform Web Pengelolaan Stok, Penjualan, Penggajian, dan Laporan Keuangan Multi-Cabang",
      desc1:
        "Mengembangkan sistem manajemen retail multi-cabang berbasis PHP untuk menyatukan proses operasional berbagai cabang bisnis dalam satu sistem terintegrasi.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mengelola stok barang, transaksi penjualan, data karyawan, penggajian, dan laporan keuangan, dilengkapi Role-Based Access Control (RBAC) untuk keamanan serta pengelolaan hak akses yang lebih terstruktur.",
      tags: [
        "PHP",
        "MySQL",
        "Multi-Branch ERP",
        "RBAC Security",
        "Payroll & Finance"
      ],
      status: "Completed",
      category: "Multi-Branch Retail ERP",
      year: "Des 2025 – Feb 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "7",
      numeral: "VII",
      title: "ASSET MANAGEMENT SYSTEM",
      subtitle: "Sistem Manajemen & Pelacakan Aset — LPP RRI Padang",
      metaBadge: "INSTITUTIONAL WEB // LPP RRI PADANG",
      tagline: "Platform Web Digitalisasi Inventaris dan Pelacakan Aset Terintegrasi",
      desc1:
        "Mengembangkan Asset Management Information System berbasis web untuk mendukung pengelolaan aset secara terintegrasi di LPP RRI Padang.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mempermudah proses pelacakan aset, pencatatan riwayat, dan pengelolaan data inventaris agar lebih rapi, terorganisir, cepat, serta meningkatkan efisiensi operasional instansi.",
      tags: [
        "Web Application",
        "PHP / Laravel",
        "MySQL",
        "Asset Tracking",
        "Reporting"
      ],
      status: "Completed",
      category: "Enterprise Asset Management",
      year: "Des 2025 – Feb 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "8",
      numeral: "VIII",
      title: "POS FEDLY CELL",
      subtitle: "Sistem Point of Sales (POS) Berbasis Web — UMKM Fedly Cell",
      metaBadge: "POINT OF SALES // UMKM FEDLY CELL",
      tagline: "Aplikasi Web Kasir & Manajemen Produk dengan PHP Native, MySQL, dan Bootstrap 5",
      desc1:
        "Mengembangkan sistem Point of Sales (POS) berbasis web untuk UMKM Fedly Cell guna mendigitalisasi proses pencatatan transaksi penjualan harian.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Dibangun menggunakan PHP Native, MySQL, dan Bootstrap 5 untuk pengelolaan transaksi penjualan serta data produk secara rapi dan efisien, dilengkapi Role-Based Access Control antara kasir dan pemilik toko.",
      tags: [
        "PHP Native",
        "MySQL",
        "Bootstrap 5",
        "Point of Sales",
        "RBAC"
      ],
      status: "Completed",
      category: "Point of Sales (POS)",
      year: "Jan 2025 – Feb 2026",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "9",
      numeral: "IX",
      title: "SI INVENTORY DOSIR",
      subtitle: "Sistem Inventory & Monitoring Dokumen — PT TASPEN Padang",
      metaBadge: "ENTERPRISE ARCHIVE // PT TASPEN (PERSERO)",
      tagline: "Platform Web Peminjaman, Pengembalian, dan Notifikasi Real-Time Dokumen Kepegawaian",
      desc1:
        "Mengembangkan sistem informasi inventory dosir berbasis web untuk PT TASPEN (Persero) Kantor Cabang Padang guna memodernisasi pengelolaan arsip dokumen kepegawaian.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Mempermudah pencarian dokumen, pencatatan sirkulasi peminjaman dan pengembalian, serta monitoring status arsip secara efisien melalui fitur notifikasi real-time.",
      tags: [
        "Web Information System",
        "PHP / Laravel",
        "MySQL",
        "Real-Time Notification",
        "Document Archive"
      ],
      status: "Completed",
      category: "Document Management System",
      year: "Juli – Sept 2025",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    },
    {
      id: "10",
      numeral: "X",
      title: "SISTEM MANAJEMEN RAPAT",
      subtitle: "Sistem Jadwal & Undangan Rapat — DPRD Kab. Rokan Hulu",
      metaBadge: "E-GOVERNMENT // DPRD ROKAN HULU",
      tagline: "Portal Web Penjadwalan Agenda Dewan, Monitoring Status Rapat, dan Cetak Undangan PDF",
      desc1:
        "Mengembangkan sistem manajemen rapat berbasis web untuk DPRD Kabupaten Rokan Hulu guna mengintegrasikan informasi jadwal, agenda, dan data kedewanan.",
      highlightsLabel: "Implementasi Utama:",
      desc2:
        "Menyediakan dashboard terintegrasi untuk admin dan anggota dewan, autentikasi pengguna, monitoring status rapat, serta fitur cetak undangan rapat otomatis dalam format PDF.",
      tags: [
        "Web Application",
        "PHP / Laravel",
        "MySQL",
        "PDF Generation",
        "Role Authentication"
      ],
      status: "Completed",
      category: "E-Government Web System",
      year: "Juli – Sept 2025",
      demoUrl: "https://github.com/RimuruTempestCkCK"
    }
  ]
};
