export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'saas' | 'business' | 'ecommerce' | 'mobile';
  categoryLabel: string;
  badge?: string;
  summary: string;
  description: string;
  highlights: string[];
  techStack: string[];
  architecture?: string[];
  modelsOrEntities?: string[];
  status: 'Production' | 'Completed' | 'Ready for Deploy';
  year: string;
  demoUrl?: string;
  githubUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "bfast-parking-reservation",
    title: "BFAST KLIA Parking Reservation",
    subtitle: "Sistem Tempahan & Bayaran Parkir Lapangan Terbang KLIA",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "API & Webhook",
    summary:
      "Sistem tempahan parkir KLIA yang mengintegrasikan frontend Webflow, gerbang pembayaran Billplz, dan bot Telegram untuk pengendali parkir.",
    description:
      "BFAST merupakan sistem backend penuh untuk menampung tempahan parkir KLIA. Pelanggan membuat tempahan melalui borang widget yang di-embed pada laman web Webflow, yang kemudiannya memanggil Laravel API. Sebaik sahaja bayaran disahkan menerusi webhook Billplz, sistem menghantar notifikasi serta-merta ke bot Telegram operator parkir dan mengeluarkan resit/baucar tempahan kepada pelanggan.",
    highlights: [
      "Integrasi API tanpa gangguan (*headless*) dengan widget Webflow",
      "Gerbang pembayaran Billplz dengan automasi pengesahan webhook",
      "Integrasi bot Telegram dua hala untuk pengendali menyemak tempahan kenderaan",
      "Penjanaan baucar tempahan dan e-mel pengesahan secara automatik",
    ],
    techStack: ["Laravel", "Billplz API", "Telegram Bot API", "Webflow Embed", "MySQL", "REST API"],
    architecture: [
      "Pelanggan → Webflow Embed Widget → Laravel API",
      "Billplz Webhook → /api/payment/webhook → Pengesahan Status",
      "Sistem → Telegram Bot Notifikasi kepada Operator Parkir",
    ],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/bfast-parking-reservation",
  },
  {
    id: "barbershop-saas",
    title: "Barbershop Multi-Tenant SaaS",
    subtitle: "Platform Pengurusan Cawangan & Komisen Barber",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "Multi-Tenant",
    summary:
      "Aplikasi SaaS multi-tenant untuk rangkaian kedai gunting rambut dengan modul langganan cawangan, penetapan komisen staf, dan POS.",
    description:
      "Platform SaaS berasaskan seni bina multi-tenant yang membolehkan pemilik kedai gunting rambut menguruskan beberapa cawangan serentak. Sistem ini merangkumi pelan langganan berperingkat, pengiraan komisen staf barber mengikut jenis servis, log transaksi POS, serta papan pemuka admin platform.",
    highlights: [
      "Seni bina Multi-Tenant (Tenant, Branch, Staff, PlatformAdmin)",
      "Kiraan komisen automatik bagi setiap servis dan staf",
      "Pengurusan pelan langganan bulanan/tahunan (SubscriptionPlan)",
      "Papan pemuka analitik jualan harian dan prestasi staf mengikut cawangan",
    ],
    techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL", "Blade Components"],
    modelsOrEntities: ["Tenant", "Branch", "Staff", "Service", "Commission", "SubscriptionPlan", "Transaction"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/barbershop-saas",
  },
  {
    id: "spa-booking-system",
    title: "Spa Booking & Schedule System",
    subtitle: "Sistem Kalendar Tempahan & Pengurusan Slot Spa",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "Next.js App",
    summary:
      "Sistem kalendar tempahan dalaman pantas dengan pengesanan pertindihan slot automatik dan pautan peringatan WhatsApp terus.",
    description:
      "Aplikasi pengurusan tempahan dalaman yang dibina khas untuk perniagaan spa (operasi 1 staf). Menggantikan catatan manual dengan paparan grid harian dan mingguan yang interaktif. Sistem menghalang sebarang 'double-booking' secara pintar dan menyediakan butang pautan WhatsApp pantas untuk menghantar peringatan temujanji terus kepada pelanggan.",
    highlights: [
      "Paparan kalendar interaktif: Paparan Grid Jam Harian & Ringkasan Mingguan",
      "Auto-block slot: Sistem menyekat tempahan baharu jika masa bertindih dengan rekod sedia ada",
      "Pautan terus WhatsApp untuk pengesahan & peringatan temujanji pantas",
      "Reka bentuk mesra telefon pintar untuk kegunaan harian staf semasa menerima tempahan",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide React"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/spa-booking-system",
  },
  {
    id: "clinic-system",
    title: "Clinic Queue & Patient Management",
    subtitle: "Sistem Pengurusan Giliran, Temujanji & Rekod Pesakit",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Livewire Real-time",
    summary:
      "Sistem klinik lengkap merangkumi sesi giliran pesakit (queue), jadual temujanji, rekod alahan, dan penetapan bilik rawatan.",
    description:
      "Sistem pengurusan operasi harian klinik kesihatan yang dibina menggunakan Laravel dan Livewire. Menyediakan aliran kerja daripada pendaftaran pesakit, penetapan nombor giliran (queue session), penjejakan amaran alahan pesakit (patient allergy warnings), jenis aduan/simptom, hingga ke penugasan bilik rawatan doktor.",
    highlights: [
      "Pengurusan giliran pesakit secara masa nyata (Queue Session & Room Assignment)",
      "Pangkalan data rekod perubatan pesakit bersama amaran alahan (Patient Allergies)",
      "Penjadualan slot temujanji doktor dan penjejakan status kehadiran",
      "Konfigurasi tetapan klinik yang anjal mengikut waktu operasi",
    ],
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "Alpine.js"],
    modelsOrEntities: ["Clinic", "QueueSession", "Appointment", "PatientContact", "PatientAllergy", "Room", "ComplaintType"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/clinic-system",
  },
  {
    id: "pos-system",
    title: "POS & Double-Entry Accounting System",
    subtitle: "Point of Sale Bersepadu Lejar Perakaunan Bersiri",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Accounting Core",
    summary:
      "Sistem POS runcit yang diintegrasikan terus dengan sistem perakaunan kemasukan berganda (double-entry journal entry).",
    description:
      "Sistem jualan kedai (POS) pintar yang bukan sahaja menguruskan transaksi pelanggan dan inventori produk, malah mengemas kini jurnal perakaunan lejar secara automatik bagi setiap jualan dan perbelanjaan. Setiap transaksi merekodkan debit/kredit pada carta akaun secara seimbang.",
    highlights: [
      "Pusat Jualan (POS) pantas dengan sokongan katalog produk dan diskaun",
      "Enjin perakaunan kemasukan berganda (JournalEntry, JournalEntryLine & Accounts)",
      "Pengurusan perbelanjaan perniagaan (Expenses) dan klasifikasi kategori",
      "Laporan kewangan harian dan imbangan lejar yang tepat",
    ],
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL"],
    modelsOrEntities: ["Sale", "Order", "Product", "JournalEntry", "JournalEntryLine", "Account", "Expense"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/pos-system",
  },
  {
    id: "inventory-system",
    title: "Smart Multi-Location Inventory",
    subtitle: "Pengurusan Stok Pelbagai Lokasi, PO & Jejak Audit",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Supply Chain",
    summary:
      "Platform pengurusan inventori perusahaan dengan sokongan pelbagai gudang/lokasi, Pesanan Pembelian (PO), dan audit pergerakan stok.",
    description:
      "Aplikasi kawalan stok berskala untuk perniagaan yang mempunyai beberapa gudang simpanan atau cawangan. Menyokong kitaran penuh pembekalan: pengurusan pembekal, pesanan pembelian (Purchase Orders & PO Items), penetapan paras stok minimum (reorder levels), dan log pergerakan stok (StockMovement) untuk ketelusan audit.",
    highlights: [
      "Pemantauan paras stok mengikut lokasi fizikal berbeza (Multi-Location & StockLevel)",
      "Kitaran pesanan pembelian pembekal (Purchase Orders & PO Items lifecycle)",
      "Jejak audit pergerakan stok (in/out/transfer) bagi menghalang kehilangan barangan",
      "Sistem tagging produk dan kategorisasi berhierarki",
    ],
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL"],
    modelsOrEntities: ["Product", "StockLevel", "Location", "PurchaseOrder", "PurchaseOrderItem", "Supplier", "StockMovement"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/inventory-system",
  },
  {
    id: "crm-takaful-tracker",
    title: "CRM Takaful Advisor Tracker",
    subtitle: "Sistem Pengurusan Pelanggan & Polisi Ejen Takaful",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "CRM Pipeline",
    summary:
      "Sistem penjejakan prospek dan pengurusan kitaran hayat polisi takaful khusus untuk agensi kewangan dan perunding takaful.",
    description:
      "Aplikasi CRM berorientasikan penasihat kewangan Islamik untuk mengurus saluran prospek (prospect funnel), rekod sijil perlindungan (Certificate), jenis pelan (PlanType), serta maklumat kontak klien. Membantu ejen memantau pembaharuan sijil dan meningkatkan kadar penukaran jualan.",
    highlights: [
      "Saluran prospek berperingkat (Prospek Baru → Temujanji → Tutup Jualan)",
      "Pengurusan sijil polisi (Certificate) berserta tarikh matang dan premium caruman",
      "Pengkatalogan jenis pelan perlindungan dan rider tambahan (PlanType)",
      "Pangkalan data klien bersepadu dengan sejarah komunikasi",
    ],
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL"],
    modelsOrEntities: ["Prospect", "Client", "Certificate", "PlanType", "User"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/crm-takaful-tracker",
  },
  {
    id: "tracking-system",
    title: "Factory Job Floor Tracking",
    subtitle: "Sistem Pengesanan Aliran Produksi Kilang Berasaskan Barcode",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Industrial IoT/Barcode",
    summary:
      "Sistem pemantauan lantai pengeluaran kilang yang merekodkan pergerakan setiap pesanan kerja melalui imbasan stesen.",
    description:
      "Penyelesaian digital bagi industri perkilangan dan bengkel pembuatan untuk menjejak pesanan kerja (ProductionJob) dari stesen permulaan sehingga pembungkusan. Pekerja mengimbas kod bar pesanan di setiap stesen kerja (Station), dan sistem mencatat waktu operasi, kelajuan kitaran, serta status kerja secara telus.",
    highlights: [
      "Pengesanan aliran kerja di stesen produksi (Station & JobScan)",
      "Pengurangan ralat pengeluaran dan pengesanan kesesakan (bottleneck)",
      "Log imbasan masa nyata dengan identiti operator kilang",
      "Laporan status pesanan kerja dari proses mentah ke produk siap",
    ],
    techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL", "Barcode Scanning"],
    modelsOrEntities: ["ProductionJob", "JobScan", "Station", "User"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/tracking-system",
  },
  {
    id: "sistem-ejen",
    title: "Sistem Pengurusan Ejen & Dropship",
    subtitle: "Platform Rangkaian Pengedaran & Komisen Bertingkat",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Multi-Tier Commission",
    summary:
      "Platform e-dagang agensi dan dropship dengan pengiraan komisen automatik, varian produk, dan pengiraan kadar pos tempatan.",
    description:
      "Sistem backend dan portal untuk syarikat berasaskan rangkaian ejen, stokis, dan dropship. Menguruskan pesanan borong, penjejakan komisen berbilang peringkat mengikut hierarki ejen, penetapan varian saiz/warna produk, serta pengiraan caj pos automatik.",
    highlights: [
      "Pengiraan komisen bertingkat automatik semasa pesanan disahkan",
      "Sokongan varian produk komprehensif (ProductVariant & Categories)",
      "Jadual kadar pos dinamik mengikut berat dan zon penghantaran (PostageRate)",
      "Papan pemuka ejen untuk menyemak baki komisen dan pesanan pelanggan",
    ],
    techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL"],
    modelsOrEntities: ["Order", "OrderItem", "Product", "ProductVariant", "Commission", "PostageRate", "User"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/sistem-ejen",
  },
  {
    id: "fsui",
    title: "FSUI Cross-Platform Hybrid App",
    subtitle: "Aplikasi E-Dagang Mudah Alih Web + iOS + Android (Capacitor)",
    category: "mobile",
    categoryLabel: "Mobile & API",
    badge: "Cross-Platform",
    summary:
      "Aplikasi e-dagang mudah alih hibrid menggunakan Next.js dan Capacitor untuk pelancaran serentak di Web, Android, dan iOS.",
    description:
      "Aplikasi mudah alih moden yang memanfaatkan teknologi web terkini (Next.js & TypeScript) dan dibungkus menjadi aplikasi natif iOS dan Android menggunakan Capacitor. Mengandungi aliran katalog, troli pesanan, dompet digital, dan diuji menggunakan suite ujian unit Vitest.",
    highlights: [
      "Satu pangkalan kod (Single Codebase) untuk Web, iOS dan Android",
      "Integrasi API natif peranti pintar melalui Capacitor plugins",
      "Pengujian unit komprehensif dengan Vitest dan laporan liputan kod",
      "UI responsif bertaraf aplikasi natif dengan Tailwind CSS",
    ],
    techStack: ["Next.js", "Capacitor", "TypeScript", "Tailwind CSS", "Vitest", "pnpm"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/fsui",
  },
  {
    id: "ikdotmy",
    title: "Multi-Courier Parcel Logistics Engine",
    subtitle: "Enjin Semakan & Agregasi Status Kurier Pelbagai Saluran",
    category: "mobile",
    categoryLabel: "Mobile & API",
    badge: "Logistics API",
    summary:
      "Sistem agregasi penjejakan bungkusan yang menghubungkan pelbagai syarikat kurier utama dalam satu antaramuka seragam.",
    description:
      "Penyelesaian logistik yang menyepadukan semakan status penjejakan parcel daripada pelbagai pembekal kurier di Malaysia termasuk Poslaju, J&T Express, NinjaVan, Citylink Express, dan Line Clear Express. Menyeragamkan status penghantaran ke dalam satu format JSON yang konsisten.",
    highlights: [
      "Penyepaduan API kurier utama: Poslaju, J&T, NinjaVan, Citylink, Line Clear",
      "Penyeragaman status parcel (Diterima, Dalam Transit, Keluar Penghantaran, Selesai)",
      "Caching pintar untuk mengurangkan beban kuota panggilan API pihak ketiga",
      "Antaramuka pantas berasaskan Vue.js dan Tailwind CSS",
    ],
    techStack: ["Laravel", "Vue.js", "Tailwind CSS", "REST API", "Docker"],
    status: "Completed",
    year: "2023",
    githubUrl: "https://github.com/faizzuddin0215/ikdotmy",
  },
  {
    id: "kiosk-kopi",
    title: "Kiosk Kopi Self-Service Terminal",
    subtitle: "Antaramuka Kios Pesanan Minuman Skrin Sentuh",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Touchscreen Kiosk",
    summary:
      "Antaramuka kios layan diri (self-ordering) skrin sentuh yang pantas untuk kedai kopi dan minuman berkonsepkan layan diri.",
    description:
      "Aplikasi kios layan diri moden yang dibina dengan Vue.js dan Vite. Direka khas untuk paparan skrin sentuh dengan butang besar, navigasi menu intuitif, pilihan penyesuaian minuman (tahap ais, kemanisan gula, pilihan susu), dan ringkasan pembayaran pantas.",
    highlights: [
      "Antaramuka skrin sentuh intuitif dan mesra pelanggan layan diri",
      "Modul penyesuaian item minuman (kadar gula, jenis ais, add-on syrup)",
      "Pengiraan troli jualan masa nyata dengan tindak balas visual pantas",
      "Ringan dan boleh dipasang pada perkakasan tablet/mini PC kios",
    ],
    techStack: ["Vue.js", "Vite", "Tailwind CSS", "Pinia Store"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/kiosk-kopi",
  },
  {
    id: "mahsuri-shark-gallery",
    title: "Mahsuri Shark Gallery & Ticketing",
    subtitle: "Portal Pengurusan Tiket Acara, Galeri & Cenderamata",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Ticketing & Shop",
    summary:
      "Sistem pengurusan tiket lawatan pameran galeri dan e-dagang cenderamata merchandise berintegrasi penuh.",
    description:
      "Platform digital untuk pameran galeri seni dan acara yang membolehkan pengunjung membeli tiket lawatan mengikut slot tarikh dan masa, serta membeli cenderamata galeri. Admin mempunyai kawalan penuh terhadap kuantiti tiket, inventori produk, dan rekod pesanan pelanggan.",
    highlights: [
      "Sistem tempahan slot tiket acara (Event & Ticketing)",
      "Katalog jualan produk merchandise galeri (Product & Orders)",
      "Papan pemuka pengurusan pelawat dan laporan kutipan jualan",
      "Pengesahan tiket menggunakan kod rujukan unik",
    ],
    techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL"],
    modelsOrEntities: ["Event", "Product", "Order", "User"],
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/faizzuddin0215/mahsuri-shark-gallery",
  },
];

export const skillsData = {
  backend: [
    { name: "Laravel (PHP)", level: "Advanced", desc: "Eloquent, Livewire, Artisan, Multi-Tenancy, Queue Jobs" },
    { name: "RESTful API Architecture", level: "Advanced", desc: "Webhook Handlers, Headless APIs, JSON Schemas" },
    { name: "Node.js & Next.js Server", level: "Intermediate", desc: "Server Actions, App Router, Route Handlers" },
    { name: "MySQL & PostgreSQL", level: "Advanced", desc: "Schema Design, Indexing, Double-Entry Ledgers, Migrations" },
  ],
  frontend: [
    { name: "Next.js & React", level: "Advanced", desc: "App Router, Server/Client Components, Hooks, State" },
    { name: "TypeScript & Modern JS", level: "Advanced", desc: "Type-safety, ESNext, Asynchronous flows" },
    { name: "Tailwind CSS", level: "Expert", desc: "Utility-first responsive layouts, custom design systems" },
    { name: "Vue.js & Alpine.js", level: "Intermediate", desc: "Reactive UI widgets, Vite bundling, Kiosk apps" },
  ],
  mobileAndDevops: [
    { name: "Capacitor (Cross-Platform)", level: "Intermediate", desc: "Web to Native iOS & Android bundling" },
    { name: "Git, GitHub & CI/CD", level: "Advanced", desc: "Branch workflows, GitHub Actions, Vercel Deployments" },
    { name: "Docker & Containerization", level: "Intermediate", desc: "Multi-service compose, staging environments" },
  ],
  integrations: [
    { name: "Billplz & ToyyibPay", desc: "Gerbang pembayaran tempatan Malaysia & automasi webhook" },
    { name: "Telegram Bot API", desc: "Bot notifikasi operasi & pengurusan tempahan dua hala" },
    { name: "WhatsApp Direct Schemes", desc: "Peringatan temujanji automatik & pesanan pantas" },
    { name: "Multi-Courier Tracking APIs", desc: "Integrasi status penghantaran Poslaju, J&T, NinjaVan" },
  ],
};
