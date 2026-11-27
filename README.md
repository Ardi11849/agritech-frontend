# 🖥️ AgriTech Frontend — Modern Smart Farming Web Application

> **Next.js 16 Web Application untuk AgriTech Smart Farming Ecosystem**  
> Dibangun dengan **React 19**, **Tailwind CSS v4**, **TypeScript**, dan arsitektur fitur modular (*Feature-First Architecture*).

Untuk dokumentasi lengkap sistem, arsitektur monorepo, serta panduan backend, silakan baca [README.md Utama di Root Proyek](../README.md).

---

## 📑 Daftar Isi

- [Struktur Direktori Frontend](#-struktur-direktori-frontend)
- [Fitur Utama Frontend](#-fitur-utama-frontend)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Panduan Menjalankan Frontend](#-panduan-menjalankan-frontend)
- [Quality Gate & Linting](#-quality-gate--linting)

---

## 📂 Struktur Direktori Frontend

```text
agritech-frontend/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # Rute publik (Login)
│   │   └── login/page.tsx
│   ├── (dashboard)/            # Rute terproteksi Dashboard Layout
│   │   ├── dashboard/          # Ringkasan eksekutif KPI
│   │   ├── masters/            # Master tanaman, lokasi, barang, users
│   │   ├── plan/               # SOP agronomi & Kanban board
│   │   ├── production/         # Sesi tanam, telemetri harian, inventori
│   │   ├── finance/            # Pembelian, penjualan, analisa HPP, perpajakan
│   │   └── reports/            # Laporan & audit trail
│   ├── layout.tsx              # Root HTML & body wrapper
│   └── page.tsx                # Redirection handler
│
├── src/
│   └── modules/                # Feature-First Architecture
│       ├── core/               # UI Kit reusable, i18n dictionary, Axios client
│       │   ├── api/            # Axios instance dengan JWT token injection
│       │   ├── components/     # DataTable, StatCard, PageHeader, Modal
│       │   ├── i18n/           # Kamus dwibahasa ID/EN & headless translation engine
│       │   └── utils/          # Formatting mata uang, error extractor
│       ├── auth/               # Context autentikasi, hooks useLogin
│       ├── masters/            # Komponen & views kelola data master
│       ├── plan/               # Kanban drag-and-drop & SOP reader
│       ├── production/         # Sensor telemetry charts & harvest logging
│       ├── finance/            # Modul finansial terintegrasi
│       │   ├── purchases/      # Manajemen nota belanja & breakdown alokasi
│       │   ├── sales/          # Faktur penjualan, piutang, fulfillment
│       │   ├── hpp/            # Analisa HPP sesi & unit economics ([id])
│       │   └── tax/            # PPh Final UMKM & monitoring jatuh tempo
│       └── reports/            # Executive analytics & system audit
│
├── public/                     # Asset statis, logo, dan favicon
├── package.json                # Dependensi proyek
└── tsconfig.json               # Konfigurasi TypeScript ketat
```

---

## 🌟 Fitur Utama Frontend

1. **Dark Emerald Accounting Theme:** Desain visual profesional berbasis Tailwind CSS v4 yang nyaman di mata untuk pemantauan data finansial dan telemetri kebun.
2. **DataTable Fleksibel:** Komponen tabel terstandarisasi dengan sorting, pagination, pencarian cepat, dan custom cell renderer (prop `cell`).
3. **Multi-Language Engine Hybrid:** Pilihan bahasa Indonesia dan Inggris secara instan tanpa glitch layout serta perlindungan atribut `notranslate` pada angka finansial.
4. **Analisa Realisasi HPP (RHPP):** Visualisasi rumus unit economics per kilogram, perbandingan proporsi biaya, dan rincian alokasi prorata harian.
5. **Tax Compliance Tracker:** Dashboard pemantauan jatuh tempo pembayaran PPh Final UMKM tanggal 15 dengan indikator status otomatis (`NORMAL`, `WARNING_H7`, `OVERDUE`, `PAID`).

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
