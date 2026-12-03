# 🖥️ AgriTech Frontend — Modern Smart Farming Web Application

> **Next.js 16 Web Application untuk AgriTech Smart Farming Ecosystem (5-Pillar ERP)**  
> Dibangun dengan **React 19**, **Tailwind CSS v4**, **TypeScript**, dan arsitektur fitur modular (*Feature-First Architecture*).

Untuk dokumentasi lengkap sistem, arsitektur monorepo, serta panduan backend Rust, silakan baca [README.md Utama di Root Proyek](../README.md).

---

## 📑 Daftar Isi

- [Struktur Direktori Frontend](#-struktur-direktori-frontend)
- [Fitur Utama Frontend](#-fitur-utama-frontend)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Panduan Menjalankan Frontend](#-panduan-menjalankan-frontend)
- [Deployment Produksi (Vercel)](#-deployment-produksi-vercel)
- [Quality Gate & Linting](#-quality-gate--linting)

---

## 📂 Struktur Direktori Frontend

```text
agritech-frontend/
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Rute publik (Login)
│   │   └── login/page.tsx
│   ├── (dashboard)/                  # Rute terproteksi Dashboard Layout
│   │   ├── dashboard/                # Executive Command Center 5-Pilar
│   │   ├── profile/                  # Halaman Profil & Ganti Password Mandiri (/profile)
│   │   ├── masters/                  # Master tanaman, lokasi, instalasi, barang, users, roles
│   │   ├── plan/                     # SOP agronomi & Kanban board
│   │   ├── production/               # Sesi tanam, telemetri harian, inventori & gudang
│   │   ├── finance/                  # Pembelian, penjualan, analisa HPP ([id]), perpajakan
│   │   └── reports/                  # Pilar 5: Laporan & Audit
│   │       ├── summary/              # Buku Besar Arus Kas & Ekspor CSV
│   │       ├── audit/                # Audit Trail JSON Diff Viewer
│   │       └── ai-audit/             # AI Audit 4-Rule Anomaly Dashboard
│   ├── layout.tsx                    # Root HTML, ToastProvider (z-[100]), & Loading Lock
│   └── page.tsx                      # Landing page modern AgriTech
│
├── src/
│   └── modules/                      # Feature-First Architecture
│       ├── core/                     # UI Kit reusable, i18n dictionary, Axios client
│       │   ├── api/                  # Axios instance (JWT injection, error enrichment, auto-toast)
│       │   ├── components/           # Sidebar, DashboardHeader, QuickSearchModal (Ctrl+K), UI Kit
│       │   ├── context/              # ToastContext (z-[100]) & Global Loading Lock
│       │   ├── i18n/                 # Kamus dwibahasa ID/EN & headless translation engine
│       │   └── utils/                # Formatting mata uang, error humanizer, navigationSearch
│       ├── auth/                     # Autentikasi JWT, cookies, hooks useLogin
│       ├── dashboard/                # Executive Command Center, OperationalAlerts, FarmHealthMeter
│       ├── profile/                  # Self-Service User Profile & Change Password (/profile)
│       ├── masters/                  # Komponen & views kelola data master
│       ├── plan/                     # Kanban drag-and-drop & SOP checklist reader
│       ├── production/               # Sensor telemetry charts, daily readings, & inventory
│       ├── finance/                  # Modul finansial terintegrasi
│       │   ├── purchases/            # Manajemen nota belanja & breakdown alokasi HPP
│       │   ├── sales/                # Faktur penjualan, piutang, fulfillment panen
│       │   ├── hpp/                  # Analisa Realisasi HPP sesi & unit economics ([id])
│       │   └── tax/                  # PPh Final UMKM (WP OP Rp 500 Jt YTD vs Badan) & TaxGuidePanel
│       └── reports/                  # Pilar 5: Executive Analytics & Audit
│           ├── summary/              # Buku besar arus kas (Inflow/Outflow) & CSV Export
│           ├── audit/                # Audit Trail tabel & Before/After JSON Diff Modal
│           └── ai-audit/             # AI Audit Health Score, filter kategori/severity, & rekomendasi
│
├── public/                           # Asset statis, hero images, logo, dan favicon
├── package.json                      # Dependensi proyek
└── tsconfig.json                     # Konfigurasi TypeScript ketat
```

---

## 🌟 Fitur Utama Frontend

1. **Executive Command Center 5-Pilar (`/dashboard`):** Ringkasan KPI finansial & agronomi real-time, grafik pertumbuhan 6 bulan, `FarmHealthMeter` dengan target pH/PPM dinamis, `ActiveSessionsTable`, serta `OperationalAlerts` (sesi belum lapor, stok kritis, alokasi hampir habis, dan kewajiban pajak aktif yang otomatis menyembunyikan status `EXEMPT`).
2. **Pilar 5 — Reports, Audit Trail, & AI Audit (`/reports/*`):**
   - **Buku Besar Arus Kas (`/reports/summary`):** Rekapitulasi pemasukan penjualan dan pengeluaran pembelian lengkap dengan filter lokasi, mode *Cash Accounting*, dan ekspor CSV.
   - **Audit Trail Sistem (`/reports/audit`):** Pemantauan seluruh mutasi data dengan *Before/After JSON Diff Viewer* dan filter query URL.
   - **AI Audit Cerdas (`/reports/ai-audit`):** Skor kesehatan sistem dan deteksi anomali 4-aturan (*price spike*, kebocoran HPP, margin tipis, stok kritis) dengan filter kategori dan severity.
3. **Tax Compliance UU HPP & PP 55/2022 (`/finance/tax`):** Mendukung **WP Orang Pribadi** (fasilitas bebas PPh Final s/d omzet kumulatif **Rp 500 Juta/tahun** dengan `TaxThresholdCard` progress bar YTD & status **`EXEMPT`**) maupun **WP Badan Usaha**, dilengkapi **`TaxGuidePanel`** berisi tautan regulasi resmi pemerintah (`UU 7/2021`, `PP 55/2022`, `Coretax DJP`) dan panduan 4 langkah e-Billing (`KAP 411128 / KJS 420` dengan tombol salin cepat).
4. **Halaman Profil & Keamanan Akun Mandiri (`/profile`):** Pusat pengelolaan identitas (ubah Nama & Email) dan ganti password mandiri dengan *Password Strength Meter* & *Show/Hide Toggle*, dapat diakses semua peran aktif melalui Sidebar, Header avatar, maupun Command Palette (`Ctrl + K`).
5. **Global `ToastContext` (`z-[100]`) & Humanized Error Handling:** Interceptor Axios memperkaya error teknis/SQL menjadi pesan bisnis Bahasa Indonesia yang ramah pengguna, otomatis memicu notifikasi toast pada mutasi gagal, serta menampilkan *Inline Error Banner* pada seluruh modal hapus/konfirmasi.
6. **Dark Emerald Accounting Theme & Hybrid i18n:** Desain gelap profesional berbasis Tailwind CSS v4, `DataTable` terstandarisasi, *Command Palette* bilingual (`Ctrl + K`), serta perlindungan `translate="no"` pada angka finansial, kode pajak, dan identitas akun.

---

## 🛠 Teknologi yang Digunakan

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Components)
- **Library UI:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/postcss`
- **Data Fetching:** [Axios](https://axios-http.com/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome, Lucide)
- **Top Loader:** `nextjs-toploader` untuk transisi rute halus

---

## 🚀 Panduan Menjalankan Frontend

1. **Pastikan berada di folder `agritech-frontend`:**
   ```bash
   cd agritech-frontend
   ```

2. **Buat file `.env.local`:**
   ```bash
   cp .env.example .env.local
   ```
   *Isi konfigurasi:*
   ```env
   NODE_ENV=development
   NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
   API_URL=http://localhost:8080
   ```

3. **Install Dependensi:**
   ```bash
   npm install
   ```

4. **Jalankan Development Server:**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:3000`.

---

## ☁️ Deployment Produksi (Vercel)

Frontend dirancang untuk di-deploy langsung di **Vercel** yang terhubung ke Backend Rust API di **Railway**:

1. Import repositori di dashboard Vercel dan atur **Root Directory** ke `agritech-frontend`.
2. Konfigurasikan **Environment Variables** produksi berikut:
   ```env
   NEXT_PUBLIC_API_URL=https://<your-railway-api-domain>/api/v1
   API_URL=https://<your-railway-api-domain>
   ```
3. Pastikan domain produksi Vercel (mis. `https://agritech-erp.vercel.app`) sudah didaftarkan pada variabel `CORS_ORIGIN` di Railway Backend agar cookie autentikasi dan request lintas-origin berjalan aman.

---

## 🛡 Quality Gate & Linting

Sebelum melakukan commit atau pull request, pastikan seluruh quality check terpenuhi:

```bash
# 1. Typecheck TypeScript
npx tsc --noEmit

# 2. Linter ESLint
npm run lint

# 3. Build Production
npm run build
```
