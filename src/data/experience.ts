export interface ExperienceProject {
  name: string;
  details: string[];
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent?: boolean;
  subtitle?: string;
  highlights?: string[];
  subProjects?: ExperienceProject[];
  techStack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  level: "Ijazah" | "Diploma" | "Sekolah";
}

export const profileInfo = {
  fullName: "Ahmad Faizzuddin bin Ahmad Zamri",
  headline: "Senior Software Engineer · Laravel & Python Specialist",
  location: "Kuala Terengganu, Terengganu",
  phone: "018-3783177",
  email: "faizzuddin0215@gmail.com",
  experienceYears: "7+ Tahun",
  summary:
    "Jurutera Perisian dengan lebih 7 tahun pengalaman dalam pembangunan Laravel dan Python, mengkhusus dalam sistem backend berskala besar, aplikasi perusahaan, REST API, serta platform pengurusan tempahan. Berpengalaman penuh dalam SDLC, penyelesaian masalah, CI/CD, pengujian unit, dan pengoptimuman sistem.",
  languages: [
    { name: "Bahasa Melayu", level: "Bahasa Ibunda" },
    { name: "Bahasa Inggeris", level: "Mahir (Proficient)" },
  ],
};

export const workExperiences: WorkExperience[] = [
  {
    id: "freelance",
    role: "Freelance Software Developer",
    company: "Self-employed",
    period: "2026 – Kini",
    isCurrent: true,
    subtitle: "Pembangunan sistem web tersuai, SaaS & integrasi pembayaran untuk pelbagai industri",
    subProjects: [
      {
        name: "Ordering System",
        details: [
          "Membangunkan sistem pesanan berasaskan web dengan pengiraan komisen ejen automatik dan laporan transaksi bagi setiap pesanan pelanggan.",
        ],
      },
      {
        name: "Parking Booking System",
        details: [
          "Membina platform tempahan slot parkir dengan semakan kekosongan masa nyata, pengesahan tempahan, serta pengurusan zon dan jadual oleh admin.",
        ],
      },
      {
        name: "Takaful Tracker CRM",
        details: [
          "Membangunkan sistem CRM khusus untuk ejen takaful mengurus rekod polisi pelanggan dan peringatan pembaharuan sijil.",
        ],
      },
      {
        name: "POS System",
        details: [
          "Membina sistem Point-of-Sale untuk transaksi runcit dan F&B, lengkap dengan laporan untung rugi bagi memantau prestasi jualan.",
        ],
      },
      {
        name: "SportBook",
        details: [
          "Membina sistem tempahan fasiliti sukan dengan peranan admin/pengguna, penjejakan kredit mengikut sukan, kalendar bulanan, serta keselamatan sesi/CSRF yang diperkukuh.",
        ],
      },
      {
        name: "Digital Product E-Commerce System",
        details: [
          "Membangunkan platform e-dagang produk pendidikan digital berintegrasi dengan gerbang pembayaran ToyyibPay serta muat turun fail selamat.",
        ],
      },
    ],
    techStack: ["PHP Laravel", "Livewire", "Tailwind CSS", "MySQL", "ToyyibPay"],
  },
  {
    id: "building-block",
    role: "Software Engineer",
    company: "Building Block Enterprise",
    period: "Jan 2025 – Ogos 2026",
    subProjects: [
      {
        name: "Pelangi Booking System",
        details: [
          "Membangun dan menyelenggara platform pengurusan tempahan bilik menggunakan Laravel, Blade dan Tailwind CSS.",
          "Membina modul backend serta logik perniagaan untuk aliran tempahan dan pengurusan pengguna.",
          "Meningkatkan prestasi backend, kestabilan sistem, serta bekerjasama dengan pasukan dalaman bagi deployment dan penambahbaikan ciri.",
        ],
      },
      {
        name: "JSSolar",
        details: [
          "Membangunkan perkhidmatan backend untuk sistem pengurusan solar menggunakan Python.",
          "Membantu integrasi sistem, penyelesaian masalah teknikal, dan mengekalkan proses backend yang stabil serta berskala.",
        ],
      },
    ],
    techStack: ["Laravel", "Python", "Blade", "Tailwind CSS", "REST API"],
  },
  {
    id: "sabasun",
    role: "Executive – IT System Development & Multimedia",
    company: "Sabasun Hypermarket Sdn Bhd",
    period: "2025 – 2025",
    highlights: [
      "Mengurus pembangunan dan penyelenggaraan sistem ARMS serta sistem E-Invois (E-Invoice).",
      "Menyelenggara keselamatan laman web syarikat dan kemas kini sistem secara berkala.",
      "Menjalankan penyelenggaraan pencegahan bagi peralatan dan infrastruktur IT.",
      "Menyediakan latihan teknikal serta sokongan penyelesaian masalah kepada pengguna akhir.",
    ],
    techStack: ["ARMS System", "E-Invoice", "Web Security", "IT Infrastructure"],
  },
  {
    id: "firesell",
    role: "System Developer",
    company: "Firesell Software Supplies",
    period: "2018 – Kini",
    isCurrent: true,
    highlights: [
      "Membangun dan menyelenggara Agent System dengan 15+ modul termasuk Dropship, eCommerce, Affiliate, Commission, MLM, Stockist, dan Trading.",
      "Membina backend API berskala tinggi menggunakan Laravel serta melaksanakan ujian unit (unit testing) untuk kebolehpercayaan sistem.",
      "Membangunkan aplikasi mudah alih menggunakan React Native untuk memperluaskan modul Dropship, eCommerce, Commission dan Stockist.",
      "Bekerjasama dengan pasukan sokongan IT dalam merancang ciri baharu, pengujian, deployment dan menyelesaikan isu pelanggan.",
    ],
    techStack: ["Laravel", "React Native", "REST API", "PHPUnit", "MySQL"],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "Bachelor of Information Technology (Hons.) – Business Computing",
    institution: "UiTM Kuala Terengganu",
    period: "2014 – 2017",
    level: "Ijazah",
  },
  {
    degree: "Diploma in Accountancy Information System",
    institution: "UiTM Dungun",
    period: "2010 – 2013",
    level: "Diploma",
  },
  {
    degree: "Pendidikan Menengah",
    institution: "Sekolah Menengah Agama Sultan Zainal Abidin, Ladang",
    period: "2005 – 2009",
    level: "Sekolah",
  },
  {
    degree: "Pendidikan Rendah",
    institution: "Sekolah Kebangsaan Tengku Ampuan Mariam",
    period: "1999 – 2004",
    level: "Sekolah",
  },
];
