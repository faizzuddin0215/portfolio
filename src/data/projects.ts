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
  image?: string;
  gallery?: string[];
}

export const projectsData: Project[] = [
  // {
  //   id: "bfast-parking-reservation",
  //   title: "BFAST KLIA Parking Reservation",
  //   subtitle: "Sistem Tempahan & Bayaran Parkir Lapangan Terbang KLIA",
  //   category: "saas",
  //   categoryLabel: "SaaS & Tempahan",
  //   badge: "API & Webhook",
  //   image: "/projects/bfast-parking-reservation.png",
  //   summary:
  //     "Sistem tempahan parkir KLIA yang mengintegrasikan frontend Webflow, gerbang pembayaran Billplz, dan bot Telegram untuk pengendali parkir.",
  //   description:
  //     "BFAST merupakan sistem backend penuh untuk menampung tempahan parkir KLIA. Pelanggan membuat tempahan melalui borang widget yang di-embed pada laman web Webflow, yang kemudiannya memanggil Laravel API. Sebaik sahaja bayaran disahkan menerusi webhook Billplz, sistem menghantar notifikasi serta-merta ke bot Telegram operator parkir dan mengeluarkan resit/baucar tempahan kepada pelanggan.",
  //   highlights: [
  //     "Integrasi API tanpa gangguan (*headless*) dengan widget Webflow",
  //     "Gerbang pembayaran Billplz dengan automasi pengesahan webhook",
  //     "Integrasi bot Telegram dua hala untuk pengendali menyemak tempahan kenderaan",
  //     "Penjanaan baucar tempahan dan e-mel pengesahan secara automatik",
  //   ],
  //   techStack: ["Laravel", "Billplz API", "Telegram Bot API", "Webflow Embed", "MySQL", "REST API"],
  //   architecture: [
  //     "Pelanggan → Webflow Embed Widget → Laravel API",
  //     "Billplz Webhook → /api/payment/webhook → Pengesahan Status",
  //     "Sistem → Telegram Bot Notifikasi kepada Operator Parkir",
  //   ],
  //   status: "Completed",
  //   year: "2024",
  //   githubUrl: "https://github.com/faizzuddin0215/bfast-parking-reservation",
  // },
  // {
  //   id: "barbershop-saas",
  //   title: "Barbershop Multi-Tenant SaaS",
  //   subtitle: "Platform Pengurusan Cawangan & Komisen Barber",
  //   category: "saas",
  //   categoryLabel: "SaaS & Tempahan",
  //   badge: "Multi-Tenant",
  //   image: "/projects/barbershop-saas.png",
  //   summary:
  //     "Aplikasi SaaS multi-tenant untuk rangkaian kedai gunting rambut dengan modul langganan cawangan, penetapan komisen staf, dan POS.",
  //   description:
  //     "Platform SaaS berasaskan seni bina multi-tenant yang membolehkan pemilik kedai gunting rambut menguruskan beberapa cawangan serentak. Sistem ini merangkumi pelan langganan berperingkat, pengiraan komisen staf barber mengikut jenis servis, log transaksi POS, serta papan pemuka admin platform.",
  //   highlights: [
  //     "Seni bina Multi-Tenant (Tenant, Branch, Staff, PlatformAdmin)",
  //     "Kiraan komisen automatik bagi setiap servis dan staf",
  //     "Pengurusan pelan langganan bulanan/tahunan (SubscriptionPlan)",
  //     "Papan pemuka analitik jualan harian dan prestasi staf mengikut cawangan",
  //   ],
  //   techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL", "Blade Components"],
  //   modelsOrEntities: ["Tenant", "Branch", "Staff", "Service", "Commission", "SubscriptionPlan", "Transaction"],
  //   status: "Completed",
  //   year: "2024",
  //   githubUrl: "https://github.com/faizzuddin0215/barbershop-saas",
  // },
  {
    id: "spa-booking-system",
    title: "Spa Booking & Schedule System",
    subtitle: "Sistem Kalendar Tempahan & Pengurusan Slot Spa",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "Next.js App",
    image: "/projects/spa-booking-system.png",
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
  // {
  //   id: "clinic-system",
  //   title: "Clinic Queue & Patient Management",
  //   subtitle: "Sistem Pengurusan Giliran, Temujanji & Rekod Pesakit",
  //   category: "business",
  //   categoryLabel: "Operasi & ERP",
  //   badge: "Livewire Real-time",
  //   image: "/projects/clinic-system.png",
  //   summary:
  //     "Sistem klinik lengkap merangkumi sesi giliran pesakit (queue), jadual temujanji, rekod alahan, dan penetapan bilik rawatan.",
  //   description:
  //     "Sistem pengurusan operasi harian klinik kesihatan yang dibina menggunakan Laravel dan Livewire. Menyediakan aliran kerja daripada pendaftaran pesakit, penetapan nombor giliran (queue session), penjejakan amaran alahan pesakit (patient allergy warnings), jenis aduan/simptom, hingga ke penugasan bilik rawatan doktor.",
  //   highlights: [
  //     "Pengurusan giliran pesakit secara masa nyata (Queue Session & Room Assignment)",
  //     "Pangkalan data rekod perubatan pesakit bersama amaran alahan (Patient Allergies)",
  //     "Penjadualan slot temujanji doktor dan penjejakan status kehadiran",
  //     "Konfigurasi tetapan klinik yang anjal mengikut waktu operasi",
  //   ],
  //   techStack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "Alpine.js"],
  //   modelsOrEntities: ["Clinic", "QueueSession", "Appointment", "PatientContact", "PatientAllergy", "Room", "ComplaintType"],
  //   status: "Completed",
  //   year: "2024",
  //   githubUrl: "https://github.com/faizzuddin0215/clinic-system",
  // },
  {
    id: "pos-system",
    title: "POS & Double-Entry Accounting System",
    subtitle: "Point of Sale Bersepadu Lejar Perakaunan Bersiri",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Accounting Core",
    image: "/projects/pos-system.png",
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
    image: "/projects/inventory-system.png",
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
    image: "/projects/crm-takaful-tracker.png",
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
    title: "XTIVEGEAR Job Floor Tracking",
    subtitle: "Sistem Pengesanan Aliran Produksi Kilang Berasaskan Barcode & QR Stesen",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Industrial IoT/Barcode",
    image: "/projects/tracking-system.png",
    gallery: [
      "/projects/tracking-system.png",
      "/projects/tracking-system-detail.png",
      "/projects/tracking-system-scan.png",
      "/projects/tracking-system-form.png",
    ],
    summary:
      "Sistem pemantauan lantai pengeluaran kilang yang merekodkan pergerakan setiap pesanan kerja melalui imbasan QR dan 7 stesen produksi.",
    description:
      "Penyelesaian digital bagi industri perkilangan dan bengkel pembuatan (XTIVEGEAR) untuk menjejak pesanan kerja (ProductionJob) dari stesen permulaan sehingga pembungkusan. Melalui 7 stesen kerja utama (Admin Register, Designer Tune, Printing, Press Kain, Sewing, QC, dan Ready to Post), staf mengimbas kod QR pada label pesanan untuk mencatat waktu operasi, status kerja secara telus, serta mencetak label QR secara langsung.",
    highlights: [
      "Pengesanan aliran kerja di 7 stesen produksi (Admin Register hingga Ready to Post)",
      "Penjanaan dan cetakan kod QR automatik untuk setiap pesanan kerja (Print Label QR)",
      "Fungsi imbasan kamera QR secara terus dari pelayar web atau input token manual",
      "Papan pemuka masa nyata dengan ringkasan status Menunggu, Dalam Proses, URGENT, dan Siap",
    ],
    techStack: ["Laravel", "Tailwind CSS", "Vite", "MySQL", "QR & Barcode Scanning"],
    modelsOrEntities: ["ProductionJob", "JobScan", "Station", "User"],
    status: "Completed",
    year: "2024",
    demoUrl: "https://tracking-job-system.onrender.com",
    githubUrl: "https://github.com/faizzuddin0215/tracking-system",
  },
  {
    id: "sistem-ejen",
    title: "Sistem Pengurusan Ejen & Dropship",
    subtitle: "Platform Rangkaian Pengedaran & Komisen Bertingkat",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Multi-Tier Commission",
    image: "/projects/sistem-ejen.png",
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
  // {
  //   id: "fsui",
  //   title: "FSUI Cross-Platform Hybrid App",
  //   subtitle: "Aplikasi E-Dagang Mudah Alih Web + iOS + Android (Capacitor)",
  //   category: "mobile",
  //   categoryLabel: "Mobile & API",
  //   badge: "Cross-Platform",
  //   image: "/projects/fsui.png",
  //   summary:
  //     "Aplikasi e-dagang mudah alih hibrid menggunakan Next.js dan Capacitor untuk pelancaran serentak di Web, Android, dan iOS.",
  //   description:
  //     "Aplikasi mudah alih moden yang memanfaatkan teknologi web terkini (Next.js & TypeScript) dan dibungkus menjadi aplikasi natif iOS dan Android menggunakan Capacitor. Mengandungi aliran katalog, troli pesanan, dompet digital, dan diuji menggunakan suite ujian unit Vitest.",
  //   highlights: [
  //     "Satu pangkalan kod (Single Codebase) untuk Web, iOS dan Android",
  //     "Integrasi API natif peranti pintar melalui Capacitor plugins",
  //     "Pengujian unit komprehensif dengan Vitest dan laporan liputan kod",
  //     "UI responsif bertaraf aplikasi natif dengan Tailwind CSS",
  //   ],
  //   techStack: ["Next.js", "Capacitor", "TypeScript", "Tailwind CSS", "Vitest", "pnpm"],
  //   status: "Completed",
  //   year: "2024",
  //   githubUrl: "https://github.com/faizzuddin0215/fsui",
  // },
  // {
  //   id: "ikdotmy",
  //   title: "Multi-Courier Parcel Logistics Engine",
  //   subtitle: "Enjin Semakan & Agregasi Status Kurier Pelbagai Saluran",
  //   category: "mobile",
  //   categoryLabel: "Mobile & API",
  //   badge: "Logistics API",
  //   image: "/projects/ikdotmy.png",
  //   summary:
  //     "Sistem agregasi penjejakan bungkusan yang menghubungkan pelbagai syarikat kurier utama dalam satu antaramuka seragam.",
  //   description:
  //     "Penyelesaian logistik yang menyepadukan semakan status penjejakan parcel daripada pelbagai pembekal kurier di Malaysia termasuk Poslaju, J&T Express, NinjaVan, Citylink Express, dan Line Clear Express. Menyeragamkan status penghantaran ke dalam satu format JSON yang konsisten.",
  //   highlights: [
  //     "Penyepaduan API kurier utama: Poslaju, J&T, NinjaVan, Citylink, Line Clear",
  //     "Penyeragaman status parcel (Diterima, Dalam Transit, Keluar Penghantaran, Selesai)",
  //     "Caching pintar untuk mengurangkan beban kuota panggilan API pihak ketiga",
  //     "Antaramuka pantas berasaskan Vue.js dan Tailwind CSS",
  //   ],
  //   techStack: ["Laravel", "Vue.js", "Tailwind CSS", "REST API", "Docker"],
  //   status: "Completed",
  //   year: "2023",
  //   githubUrl: "https://github.com/faizzuddin0215/ikdotmy",
  // },
  {
    id: "kiosk-kopi",
    title: "Kiosk Kopi Self-Service Terminal",
    subtitle: "Antaramuka Kios Pesanan Minuman Skrin Sentuh",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Touchscreen Kiosk",
    image: "/projects/kiosk-kopi.png",
    gallery: [
      "/projects/kiosk-kopi.png",
      "/projects/kiosk-kopi-products.png",
      "/projects/kiosk-kopi-report.png",
      "/projects/kiosk-kopi-modal.png",
    ],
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
    image: "/projects/mahsuri-shark-gallery.png",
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
  {
    id: "dimsumgo",
    title: "DimSumGo Pre-Order & Pickup Storefront",
    subtitle: "Platform E-Dagang F&B dengan Jadual & Lokasi Pengambilan",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Inertia + Vue 3",
    image: "/projects/dimsumgo.png",
    summary:
      "Aplikasi tempahan makanan F&B moden dengan pengurusan menu berkategori, lokasi pengambilan (pickup), serta papan pemuka pentadbir.",
    description:
      "Sistem tempahan dalam talian untuk perniagaan F&B (DimSumGo) yang dibina menggunakan Laravel, Inertia.js dan Vue 3. Pelanggan boleh menyemak menu mengikut kategori, memilih lokasi serta jadual pengambilan (PickupLocation & PickupSchedule), dan menghantar pesanan terus ke panel admin.",
    highlights: [
      "Storefront pantas dengan Inertia.js & Vue 3 tanpa muat semula halaman",
      "Pengurusan slot masa & lokasi pengambilan (PickupLocation & PickupSchedule)",
      "Panel admin untuk kawalan pesanan, item menu, kategori dan tetapan kedai",
      "Sedia untuk deployment kontena Docker dan Render",
    ],
    techStack: ["Laravel", "Inertia.js", "Vue 3", "Tailwind CSS", "Docker"],
    modelsOrEntities: ["Category", "MenuItem", "Order", "OrderItem", "PickupLocation", "PickupSchedule", "Setting"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/faizzuddin0215/dimsumgo",
  },
  // {
  //   id: "service-card",
  //   title: "Kad Kahwin Online (Digital Card & Editor)",
  //   subtitle: "Platform E-Dagang Kad Kahwin Digital & Kanvas Editor Interaktif",
  //   category: "ecommerce",
  //   categoryLabel: "E-Dagang & Kios",
  //   badge: "Fabric.js + ToyyibPay",
  //   image: "/projects/service-card.png",
  //   summary:
  //     "Platform e-dagang kad kahwin digital lengkap dengan editor kanvas Fabric.js, gerbang pembayaran ToyyibPay, dan aliran tempahan tersuai.",
  //   description:
  //     "Aplikasi web penuh (Next.js + Drizzle ORM + libSQL) untuk jualan dan suntingan kad kahwin digital. Menyokong dua aliran pelanggan: suntingan kendiri menggunakan editor kanvas interaktif Fabric.js dan permintaan rekaan tersuai (custom fulfillment), lengkap dengan integrasi pembayaran ToyyibPay serta storan media Vercel Blob.",
  //   highlights: [
  //     "Editor kanvas interaktif berasaskan Fabric.js untuk suntingan kad secara langsung",
  //     "Integrasi gerbang pembayaran ToyyibPay dan pengurusan kitaran status pesanan",
  //     "Panel admin untuk pengurusan templat CRUD, pesanan, dan analitik Recharts",
  //     "Pangkalan data Drizzle ORM (libSQL) dan liputan ujian Vitest",
  //   ],
  //   techStack: ["Next.js", "TypeScript", "Fabric.js", "Drizzle ORM", "libSQL", "ToyyibPay", "Vercel Blob"],
  //   status: "Completed",
  //   year: "2026",
  // },
  {
    id: "loyalty-management-system",
    title: "Loyalty, Points & QR Voucher System",
    subtitle: "Sistem Keahlian, Mata Ganjaran & Penebusan Baucar QR",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "QR Rewards",
    image: "/projects/loyalty-management-system.png",
    summary:
      "Platform kesetiaan pelanggan dengan pendaftaran pantas melalui pautan/QR, penjejakan mata ganjaran, dan penebusan baucar.",
    description:
      "Sistem pengurusan kesetiaan pelanggan yang membolehkan ahli mendaftar melalui token jemputan QR, mengumpul mata ganjaran daripada pesanan dan acara (PointTransaction), serta menebus baucar diskaun (UserVoucher) di dalam papan pemuka ahli.",
    highlights: [
      "Pendaftaran ahli baharu melalui pautan jemputan & penjanaan kod QR (BaconQrCode)",
      "Lejar transaksi mata ganjaran (PointTransaction) untuk acara dan pembelian",
      "Modul penebusan baucar digital dan semakan status baucar ahli",
      "Sedia untuk deployment Docker dan Render",
    ],
    techStack: ["Laravel", "Alpine.js", "BaconQrCode", "Tailwind CSS", "Docker"],
    modelsOrEntities: ["User", "PointTransaction", "Voucher", "UserVoucher", "Event", "Order", "Setting"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/faizzuddin0215/loyalty-management-system",
  },
  {
    id: "hartanah-management-system",
    title: "Sistem Listing Hartanah (Property Portal)",
    subtitle: "Portal Penyenaraian Rumah Mesra Mudah Alih & Panel Admin Selamat",
    category: "ecommerce",
    categoryLabel: "E-Dagang & Kios",
    badge: "Express + Security",
    image: "/projects/hartanah-management-system.png",
    summary:
      "Aplikasi web penyenaraian hartanah (mobile-first) dengan tapisan lokasi dan bajet harga, butang WhatsApp terus, serta panel admin.",
    description:
      "Portal penyenaraian hartanah ringan dan pantas yang dibina dengan Node.js, Express dan EJS. Memfokuskan pengalaman pengguna telefon pintar dengan tapisan lokasi dan julat bajet, integrasi butang pertanyaan WhatsApp pra-isi, serta panel admin yang diperkukuh dengan Helmet, rate-limiting dan bcrypt.",
    highlights: [
      "Paparan awam mobile-first dengan tapisan pantas Lokasi & Bajet Harga",
      "Butang WhatsApp terus dengan mesej pra-isi maklumat hartanah",
      "Panel admin untuk muat naik gambar (Multer) dan pengurusan listing",
      "Keselamatan diperkukuh dengan Helmet, Express Rate Limit dan sesi tersulit",
    ],
    techStack: ["Node.js", "Express", "EJS", "Helmet", "Multer", "Render"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/faizzuddin0215/hartanah-management-system",
  },
  {
    id: "academy-management-system",
    title: "Academy & Tuition Management System",
    subtitle: "Sistem Pengurusan Akademi, Portal Ibu Bapa, Yuran & Gaji Guru",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "EdTech ERP",
    image: "/projects/academy-management-system.png",
    summary:
      "Sistem pengurusan pusat tuisyen dan akademi merangkumi portal ibu bapa, kehadiran pelajar, invois yuran PDF, dan penggajian guru.",
    description:
      "Platform operasi penuh untuk akademi pendidikan yang menyokong berbilang peranan (Admin, Guru, Ibu Bapa) serta sokongan dwibahasa. Merangkumi pendaftaran pelajar dan subjek, rekod kehadiran, perkembangan pembelajaran (StudentProgress), penjanaan invois yuran PDF, dan kiraan gaji guru (TeacherPayroll).",
    highlights: [
      "Portal ibu bapa khusus untuk pendaftaran anak, pemilihan subjek & semakan prestasi",
      "Pengurusan kelas, tahap pembelajaran (Level), dan rekod kehadiran (Attendance)",
      "Penjanaan invois yuran pelajar (FeeInvoice) dalam format PDF (DomPDF)",
      "Modul pengiraan gaji guru automatik (TeacherPayroll) & log masuk demo mengikut peranan",
    ],
    techStack: ["Laravel", "Tailwind CSS", "DomPDF", "MySQL", "Multi-Language"],
    modelsOrEntities: ["Student", "Teacher", "ClassRoom", "Level", "ClassEnrollment", "Attendance", "StudentProgress", "FeeInvoice", "TeacherPayroll"],
    status: "Completed",
    year: "2026",
  },
  {
    id: "employee-roster-system",
    title: "AI Employee Roster & Shift Scheduler",
    subtitle: "Sistem Penjadualan Syif Pekerja Pintar Berasaskan Google OR-Tools",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "OR-Tools CP-SAT",
    image: "/projects/employee-roster-system.png",
    summary:
      "Sistem penjadualan jadual kerja pekerja automatik yang menggabungkan Laravel, Vue.js dan enjin pengoptimuman Python Google OR-Tools CP-SAT.",
    description:
      "Penyelesaian penjadualan tenaga kerja pintar yang menggunakan mikroservis Python (Google OR-Tools CP-SAT solver) bersama backend Laravel dan frontend Vue.js. Mengambil kira keperluan staf setiap jabatan, permohonan cuti, ketersediaan pekerja, dan keutamaan syif untuk menjana jadual optimum secara automatik.",
    highlights: [
      "Enjin penjanaan jadual automatik berasaskan kekangan (Google OR-Tools CP-SAT)",
      "Pengurusan templat syif, jabatan, permohonan cuti dan ketersediaan staf",
      "Penjejakan larian penjanaan jadual (RosterGenerationRun) dan tugasan syif",
      "Seni bina mikroservis terkontena dengan Docker Compose",
    ],
    techStack: ["Laravel", "Vue.js", "Python", "Google OR-Tools", "Docker Compose"],
    modelsOrEntities: ["Roster", "RosterAssignment", "RosterGenerationRun", "ShiftTemplate", "Department", "LeaveRequest", "EmployeeAvailability"],
    status: "Completed",
    year: "2026",
  },
  {
    id: "zad-smart",
    title: "ZAD Smart Field Service & Job Management",
    subtitle: "Sistem Pengurusan Servis Teknikal, Juruteknik & Invois Pelanggan",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Livewire + Flux",
    image: "/projects/zad-smart.png",
    summary:
      "Aplikasi pengurusan kerja servis lapangan untuk mengurus pelanggan, tugasan juruteknik, muat naik foto kerja, dan penjanaan invois.",
    description:
      "Sistem operasi perkhidmatan teknikal dan penyelenggaraan yang dibina menggunakan Laravel Livewire Starter Kit dan Livewire Flux. Menguruskan rekod pelanggan, penugasan kerja kepada juruteknik (ServiceJob), dokumentasi foto tapak kerja (JobPhoto), serta eksport invois PDF dan laporan Excel.",
    highlights: [
      "Pengurusan kitaran penuh tugasan servis (ServiceJob) dan penugasan juruteknik",
      "Muat naik & dokumentasi foto kerja lapangan (JobPhoto) sebagai bukti siap kerja",
      "Penjanaan invois automatik (PDF) dan eksport data laporan ke Excel",
      "Antaramuka reaktif moden menggunakan Livewire Flux dan Laravel Fortify",
    ],
    techStack: ["Laravel", "Livewire", "Livewire Flux", "Tailwind CSS", "DomPDF", "Maatwebsite Excel"],
    modelsOrEntities: ["Customer", "Technician", "ServiceJob", "JobPhoto", "Invoice", "User"],
    status: "Completed",
    year: "2026",
  },
  {
    id: "pusat-sumber-sekolah-system",
    title: "e-PSS (Sistem Pusat Sumber Sekolah)",
    subtitle: "Sistem Pengurusan Perpustakaan Sekolah dengan Imbasan Kod QR",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "QR Library",
    image: "/projects/pusat-sumber-sekolah-system.png",
    summary:
      "Sistem pengurusan perpustakaan sekolah untuk katalog buku, keahlian murid/guru, serta pinjaman dan pemulangan buku menggunakan imbasan kamera QR.",
    description:
      "Platform digital pusat sumber sekolah (e-PSS) yang dibina menggunakan Laravel, Inertia.js dan Vue 3. Memudahkan pustakawan mengurus katalog buku, rekod ahli, serta memproses pinjaman dan pemulangan buku secara pantas menggunakan pengimbas kod QR/bar terus daripada kamera pelayar web.",
    highlights: [
      "Pengimbasan kod QR/bar terus dari pelayar web menggunakan html5-qrcode",
      "Pengurusan katalog buku, ahli perpustakaan dan rekod pinjaman/pulangan (Loan)",
      "Papan pemuka statistik pinjaman harian dan buku aktif",
      "Sokongan Docker untuk pemasangan mudah di pelayan sekolah atau awan",
    ],
    techStack: ["Laravel", "Inertia.js", "Vue 3", "html5-qrcode", "Tailwind CSS", "Docker"],
    modelsOrEntities: ["Book", "Member", "Loan", "User", "Setting"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/faizzuddin0215/e-PSS",
  },
  {
    id: "training-management-system",
    title: "Training & Trainee Management System",
    subtitle: "Sistem Pengurusan Latihan, Peserta, Sesi Kursus & Pembayaran",
    category: "business",
    categoryLabel: "Operasi & ERP",
    badge: "Next.js App",
    image: "/projects/training-management-system.png",
    summary:
      "Aplikasi pengurusan latihan korporat dan kursus dengan papan pemuka analitik, direktori peserta, jadual sesi, dan penjejakan yuran.",
    description:
      "Aplikasi web moden berasaskan Next.js dan TypeScript untuk menguruskan program latihan dan kursus. Dilengkapi tab pengurusan menyeluruh termasuk Dashboard, Direktori Peserta (Trainees), Jadual Sesi Latihan, Penjejakan Pembayaran, dan Carian Global pantas.",
    highlights: [
      "Antaramuka tab bersepadu: Dashboard, Trainees, Sessions dan Payments",
      "Carian global pantas (GlobalSearchModal) merentasi rekod peserta dan sesi",
      "Sistem notifikasi toast dan pengurusan state klien yang responsif",
      "Reka bentuk bersih menggunakan Tailwind CSS dan Lucide Icons",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React"],
    status: "Completed",
    year: "2026",
  },
  {
    id: "parking-booking-system",
    title: "Parking Booking & Zone Management",
    subtitle: "Sistem Tempahan Parkir Berzon, Slot & Pendaftaran Kenderaan",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "Livewire + Passkeys",
    image: "/projects/parking-booking-system.png",
    summary:
      "Sistem pengurusan lot dan tempahan parkir berhierarki (Lot → Zon → Slot) lengkap dengan rekod kenderaan pelanggan dan eksport laporan.",
    description:
      "Platform pengurusan parkir moden yang dibina menggunakan Laravel Livewire dan Livewire Flux. Menguruskan struktur lot parkir, pembahagian zon (ParkingZone), ketersediaan petak (ParkingSlot), profil pelanggan, kenderaan (Vehicle), serta tempahan slot secara masa nyata.",
    highlights: [
      "Pengurusan struktur berhierarki: ParkingLot, ParkingZone dan ParkingSlot",
      "Rekod kenderaan & pelanggan bersepadu dengan modul tempahan (Booking)",
      "Sokongan pengesahan moden (Laravel Fortify & Passkeys)",
      "Penjanaan resit PDF (DomPDF) dan eksport laporan Excel",
    ],
    techStack: ["Laravel", "Livewire", "Livewire Flux", "Tailwind CSS", "DomPDF", "Maatwebsite Excel"],
    modelsOrEntities: ["ParkingLot", "ParkingZone", "ParkingSlot", "Booking", "Customer", "Vehicle", "User"],
    status: "Completed",
    year: "2026",
  },
  {
    id: "event-booking-system",
    title: "Event & Package Booking System",
    subtitle: "Sistem Pengurusan Tempahan Acara, Kalendar & Pakej Pelanggan",
    category: "saas",
    categoryLabel: "SaaS & Tempahan",
    badge: "React + Vite",
    image: "/projects/event-booking-system.png",
    summary:
      "Aplikasi pengurusan tempahan acara dengan paparan kalendar interaktif, pengurusan pakej, rekod bayaran, dan notifikasi peringatan.",
    description:
      "Sistem tempahan acara berasaskan React, TypeScript dan Vite untuk menguruskan tempahan majlis dan pakej perkhidmatan. Menyediakan papan pemuka ringkasan, paparan kalendar acara, senarai tempahan, pengurusan pakej dan rekod pembayaran pelanggan.",
    highlights: [
      "Paparan Kalendar Acara dan senarai tempahan terperinci dengan modal tempahan",
      "Pengurusan pakej perkhidmatan, harga dan rekod pembayaran",
      "Papan pemuka analitik serta modul notifikasi peringatan acara",
      "Antaramuka pantas dan ringan menggunakan React, TypeScript dan Tailwind CSS",
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Lucide React"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/faizzuddin0215/farahriz-booking-demo",
  },
  // {
  //   id: "websiter-builder-system",
  //   title: "Website Builder Multi-Tenant SaaS",
  //   subtitle: "Platform Pembina Laman Web Visual, Domain Tersuai & Sejarah Halaman",
  //   category: "saas",
  //   categoryLabel: "SaaS & Tempahan",
  //   badge: "Visual Page Builder",
  //   image: "/projects/websiter-builder-system.png",
  //   summary:
  //     "Platform SaaS pembina laman web dengan editor halaman visual, sokongan domain tersuai (custom domain), perpustakaan media, dan semakan versi halaman.",
  //   description:
  //     "Sistem pembina laman web multi-tenant berasaskan Laravel dan Vue.js yang membolehkan klien membina, menyunting, dan menerbitkan laman web mereka sendiri. Menyokong pemetaan domain tersuai, mod pratonton (preview), sejarah semakan halaman (PageRevision), serta pengurusan fail media.",
  //   highlights: [
  //     "Editor halaman visual dan mod pratonton langsung sebelum penerbitan",
  //     "Sokongan berbilang laman web (multi-site) dan pemetaan domain tersuai (Domain)",
  //     "Sistem sejarah semakan halaman (PageRevision) dan perpustakaan media",
  //     "Pengasingan akses pengguna mengikut klien dan laman web (WebsiteUser)",
  //   ],
  //   techStack: ["Laravel", "Vue.js", "TypeScript", "Tailwind CSS", "MySQL"],
  //   modelsOrEntities: ["Client", "Website", "WebsiteUser", "Domain", "Page", "PageRevision", "Media"],
  //   status: "Completed",
  //   year: "2026",
  // },
  // {
  //   id: "ptc-bullion-live-system",
  //   title: "PTC Bullion Live Gold & Silver System",
  //   subtitle: "Sistem Harga Emas & Perak Masa Nyata, Price Lock & Tempahan KYC",
  //   category: "saas",
  //   categoryLabel: "SaaS & Tempahan",
  //   badge: "FinTech Demo",
  //   image: "/projects/ptc-bullion-live-system.png",
  //   summary:
  //     "Sistem dagangan bullion dengan enjin pengiraan harga emas dan perak masa nyata, fungsi kunci harga (price lock), deposit DuitNow, dan KYC.",
  //   description:
  //     "Demo interaktif sistem dagangan emas dan perak (PTC Bullion Live System) yang membuktikan keupayaan enjin pengiraan harga masa nyata, mekanisme kunci harga (price lock), aliran deposit DuitNow, pendaftaran pengesahan identiti (KYC), dan tempahan slot temujanji pelanggan.",
  //   highlights: [
  //     "Enjin pengiraan harga emas dan perak secara masa nyata",
  //     "Fungsi kunci harga (Price Lock) untuk mengikat kadar belian semasa",
  //     "Aliran pembayaran deposit DuitNow dan pendaftaran KYC pelanggan",
  //     "Modul tempahan slot temujanji serahan fizikal",
  //   ],
  //   techStack: ["HTML5", "CSS3", "JavaScript", "Real-Time Pricing Engine"],
  //   status: "Completed",
  //   year: "2026",
  // },
  // {
  //   id: "mata-asr",
  //   title: "MaTa-ASR (Malay/Tamil-English Speech Transcription)",
  //   subtitle: "Aplikasi Transkripsi Pertuturan Campur Kod Berasaskan Groq Whisper",
  //   category: "mobile",
  //   categoryLabel: "Mobile & API",
  //   badge: "AI Speech-to-Text",
  //   image: "/projects/mata-asr.png",
  //   summary:
  //     "Aplikasi web transkripsi pertuturan campur kod (code-switched) Bahasa Melayu-Inggeris dan Tamil-Inggeris menggunakan Whisper melalui Groq API.",
  //   description:
  //     "Aplikasi web AI yang dibina dengan Next.js untuk mentranskripsi audio pertuturan campur kod (Melayu-Inggeris dan Tamil-Inggeris) menggunakan model Whisper (large-v3 / large-v3-turbo) melalui Groq API, lengkap dengan mod demo/mock apabila kunci API tidak disertakan.",
  //   highlights: [
  //     "Sokongan transkripsi pertuturan campur kod Melayu-Inggeris dan Tamil-Inggeris",
  //     "Integrasi model Whisper large-v3 / large-v3-turbo melalui Groq API",
  //     "Laluan API Next.js (`/api/transcribe`) bersama mod simulasi/mock terbina dalam",
  //     "Antaramuka moden dan pantas berasaskan Next.js dan Tailwind CSS",
  //   ],
  //   techStack: ["Next.js", "React", "TypeScript", "Groq API", "Whisper AI", "Tailwind CSS"],
  //   status: "Completed",
  //   year: "2026",
  // },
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
