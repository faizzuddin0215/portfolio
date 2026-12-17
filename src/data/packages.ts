export interface ServicePackage {
  id: string;
  categoryId: "landing-page" | "company-profile" | "custom-system";
  name: string;
  badge?: string;
  price: string;
  timeline: string;
  description: string;
  features: string[];
  enquiryServiceLabel: string;
  enquiryBudgetLabel: string;
  highlighted?: boolean;
}

export interface PackageCategory {
  id: "landing-page" | "company-profile" | "custom-system";
  label: string;
  subtitle: string;
}

export const packageCategories: PackageCategory[] = [
  {
    id: "landing-page",
    label: "Landing Page",
    subtitle: "Halaman fokus penukaran tinggi untuk kempen iklan, pelancaran produk & servis.",
  },
  {
    id: "company-profile",
    label: "Portfolio & Company Profile",
    subtitle: "Laman web rasmi syarikat untuk membina kredibiliti korporat di mata klien & tender.",
  },
  {
    id: "custom-system",
    label: "Sistem Custom & SaaS",
    subtitle: "Pembangunan sistem operasi bisnes, tempahan, POS, CRM & automasi bersepadu.",
  },
];

export const servicePackages: ServicePackage[] = [
  // Landing Page
  {
    id: "lp-express",
    categoryId: "landing-page",
    name: "Landing Page Express",
    price: "RM800",
    timeline: "3 – 5 Hari Bekerja",
    description:
      "Sesuai untuk usahawan, ejen, atau kempen iklan FB/TikTok Ads yang perlukan halaman jualan pantas.",
    features: [
      "1 halaman penuh (Hero, Masalah & Solusi, Testimoni, FAQ)",
      "Reka bentuk responsif mesra telefon pintar & desktop",
      "Butang CTA terus ke WhatsApp dengan mesej pra-isi",
      "Kelajuan tinggi & asas SEO (Google-friendly)",
      "Percuma setup hosting statik & sijil SSL",
    ],
    enquiryServiceLabel: "Landing Page Express",
    enquiryBudgetLabel: "Bawah RM3,000",
  },
  {
    id: "lp-pro",
    categoryId: "landing-page",
    name: "Landing Page Pro + Borang Tempahan",
    badge: "Paling Popular",
    price: "RM1,400",
    timeline: "5 – 7 Hari Bekerja",
    description:
      "Direka untuk kempen jualan serius dengan borang tempahan/enquiry tersuai dan penjejakan iklan.",
    features: [
      "Semua ciri dalam Pakej Landing Page Express",
      "Borang tempahan atau kalkulator sebut harga automatik ke WhatsApp",
      "Integrasi Meta Pixel / TikTok Pixel / Google Analytics",
      "Galeri gambar produk atau portfolio interaktif",
      "Sokongan suntingan teks & gambar selepas pelancaran (14 hari)",
    ],
    enquiryServiceLabel: "Landing Page Pro + Borang Tempahan",
    enquiryBudgetLabel: "Bawah RM3,000",
    highlighted: true,
  },

  // Portfolio & Company Profile
  {
    id: "cp-asas",
    categoryId: "company-profile",
    name: "Company Profile Korporat",
    price: "RM1,800",
    timeline: "1 – 2 Minggu",
    description:
      "Laman web rasmi syarikat yang kemas dan profesional untuk meningkatkan keyakinan pelanggan & rakan niaga.",
    features: [
      "4 – 5 halaman lengkap (Utama, Tentang Kami, Servis, Projek, Hubungi)",
      "Borang pertanyaan pelanggan terus ke WhatsApp & Emel",
      "Peta lokasi Google Maps & pautan media sosial rasmi",
      "Reka bentuk moden mengikut warna identiti jenama syarikat",
      "Sijil keselamatan SSL (HTTPS) & integrasi domain syarikat",
    ],
    enquiryServiceLabel: "Company Profile Korporat",
    enquiryBudgetLabel: "Bawah RM3,000",
  },
  {
    id: "cp-cms",
    categoryId: "company-profile",
    name: "Portfolio & Company Profile + Admin CMS",
    badge: "Pilihan SME",
    price: "RM3,200",
    timeline: "2 – 3 Minggu",
    description:
      "Sesuai untuk syarikat yang kerap mengemas kini katalog servis, senarai projek, atau artikel berita sendiri.",
    features: [
      "Semua ciri dalam Pakej Company Profile Korporat",
      "Panel Admin (CMS) untuk tambah/ubah projek, servis & gambar sendiri",
      "Paparan galeri kes kajian (Case Study) & penapisan kategori",
      "Pengoptimuman SEO lanjutan & kelajuan muat turun pantas",
      "Latihan ringkas penggunaan panel admin & sokongan teknikal 30 hari",
    ],
    enquiryServiceLabel: "Portfolio & Company Profile + Admin CMS",
    enquiryBudgetLabel: "RM3,000 – RM8,000",
    highlighted: true,
  },

  // Sistem Custom & SaaS
  {
    id: "sys-ops",
    categoryId: "custom-system",
    name: "Sistem Operasi / Tempahan Bisnes",
    badge: "Terlaris",
    price: "Bermula RM3,500",
    timeline: "2 – 4 Minggu",
    description:
      "Penyelesaian digital khusus untuk menggantikan proses manual seperti tempahan, CRM, inventori atau POS.",
    features: [
      "Analisis aliran kerja & reka bentuk pangkalan data tersuai (Laravel / Next.js)",
      "Papan pemuka admin (Dashboard), pengurusan staf & kawalan akses",
      "Modul operasi utama (Tempahan / Inventori / CRM / Tracking QR)",
      "Penjanaan resit/invois PDF & eksport laporan ke Excel",
      "Latihan pengguna & sokongan teknikal selepas pelancaran",
    ],
    enquiryServiceLabel: "Sistem Operasi / Tempahan Bisnes (Custom)",
    enquiryBudgetLabel: "RM3,000 – RM8,000",
    highlighted: true,
  },
  {
    id: "sys-saas",
    categoryId: "custom-system",
    name: "Platform E-Dagang / SaaS Lengkap",
    price: "Bermula RM6,500",
    timeline: "4 – 6 Minggu",
    description:
      "Sistem berskala besar dengan integrasi pembayaran automatik, berbilang cawangan/ejen, dan notifikasi masa nyata.",
    features: [
      "Seni bina multi-tenant / multi-cawangan atau portal ejen & komisen",
      "Integrasi gerbang pembayaran tempatan (ToyyibPay / Billplz / DuitNow)",
      "Automasi notifikasi webhook ke WhatsApp atau Bot Telegram",
      "Ujian kestabilan, keselamatan sesi/CSRF & persediaan pelayan produksi",
      "Dokumentasi sistem & sokongan penyelenggaraan berterusan",
    ],
    enquiryServiceLabel: "Platform E-Dagang / SaaS Lengkap (Custom)",
    enquiryBudgetLabel: "RM8,000 – RM15,000",
  },
];
