# Portfolio Faizzuddin — Full-Stack Software Engineer

Portfolio peribadi moden yang memaparkan 13 sistem pengeluaran (*production-grade systems*), multi-tenant SaaS, sistem tempahan, penyelesaian operasi/ERP, e-dagang, dan aplikasi mudah alih hibrid.

Dibina dengan **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, dan **Lucide Icons**.

---

## 🚀 Panduan Menjalankan Secara Lokal

```bash
# Pasang dependensi
pnpm install

# Jalankan server pembangunan
pnpm dev
```

Buka pelayar di [http://localhost:3000](http://localhost:3000).

---

## 🌐 Cara Deploy ke Hosting Percuma (Vercel) — 100% RM0

Projek ini telah dioptimumkan untuk kompilasi statik (*static export/prerender*) dan boleh dideploy ke **Vercel** secara percuma selamanya:

### Langkah 1: Push ke GitHub Anda
Cipta repositori baharu di akaun GitHub anda (cth: `portfolio`), kemudian jalankan:

```bash
git remote add origin https://github.com/faizzuddin0215/portfolio.git
git branch -M main
git push -u origin main
```

### Langkah 2: Import di Vercel
1. Layari [vercel.com](https://vercel.com) dan log masuk menggunakan akaun GitHub anda.
2. Klik **Add New...** → **Project**.
3. Pilih repositori `portfolio` yang baru anda push.
4. Vercel akan mengesan Next.js secara automatik. Klik butang **Deploy**.

Dalam masa kurang 1 minit, portfolio anda akan siap secara *live* dengan domain percuma seperti `portfolio-faizzuddin.vercel.app` berserta sijil SSL (HTTPS) dan sokongan domain tersuai percuma.

---

## 📁 Struktur Fail Projek

```
src/
├── app/
│   ├── globals.css         # Gaya Tailwind CSS & konfigurasi tema gelap
│   ├── layout.tsx          # Metadata SEO, font Geist, dan layout asas
│   └── page.tsx            # Laman utama
├── components/
│   └── PortfolioHome.tsx   # Antaramuka portfolio interaktif & modal projek
└── data/
    └── projects.ts         # Data 13 projek & kemahiran teknikal
```

---

## 🛠️ Menambah Projek Baharu

Untuk menambah projek baharu pada masa akan datang, cuma buka [src/data/projects.ts](file:///Users/faiz_firesell/Documents/Projects/portfolio/src/data/projects.ts) dan tambah objek projek baharu ke dalam array `projectsData`.
