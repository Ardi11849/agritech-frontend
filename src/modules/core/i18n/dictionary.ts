export type AppLocale = 'id' | 'en';

export interface DictionaryEntry {
  id: string;
  en: string;
}

export interface ModuleBilingualMeta {
  id: string;
  en: string;
  keywords: string[];
}

export interface HybridTranslationResult {
  text: string;
  noTranslate: boolean;
}

/**
 * Kamus bilingual inti (Lapisan 1: Native Agritech Glossary)
 * Menjamin istilah agronomi, pilar, menu utama, dan UI core 100% presisi dan bebas halusinasi penerjemah DOM.
 */
export const DICTIONARY = {
  // --- Pilar & Navigasi Utama ---
  main_navigation: { id: 'Navigasi Utama', en: 'Main Navigation' },
  dashboard: { id: 'Dashboard', en: 'Dashboard' },
  overview: { id: 'Overview', en: 'Overview' },
  masters: { id: 'Masters', en: 'Masters' },
  plan: { id: 'Plan', en: 'Plan' },
  production: { id: 'Production', en: 'Production' },
  finance: { id: 'Finance', en: 'Finance' },
  reports: { id: 'Reports', en: 'Reports' },

  // --- Modul Standar ---
  planting_sessions: { id: 'Sesi Tanam', en: 'Planting Sessions' },
  daily_readings: { id: 'Catatan Harian', en: 'Daily Readings' },
  inventory: { id: 'Inventori & Gudang', en: 'Inventory & Warehouse' },
  plants: { id: 'Tanaman', en: 'Plants' },
  locations: { id: 'Lokasi', en: 'Locations' },
  installations: { id: 'Instalasi', en: 'Installations' },
  items: { id: 'Barang & Kategori', en: 'Items & Categories' },
  suppliers: { id: 'Pemasok', en: 'Suppliers' },
  customers: { id: 'Pelanggan', en: 'Customers' },
  users: { id: 'Pengguna', en: 'Users' },
  roles: { id: 'Hak Akses & Peran', en: 'Roles & Permissions' },
  modules: { id: 'Modul Sistem', en: 'System Modules' },
  // --- Pilar Plan & SOP ---
  sop: { id: 'SOP Kebun', en: 'Farm SOP' },
  sop_full: { id: 'Standard Operating Procedures (SOP)', en: 'Standard Operating Procedures (SOP)' },
  sop_desc: { id: 'Repositori standar kerja dan panduan operasional budidaya kebun berstruktur versi', en: 'Versioned repository of standard operational procedures and farm cultivation guidelines' },
  tasks: { id: 'Tugas & Kanban', en: 'Tasks & Kanban' },
  tasks_desc: { id: 'Distribusi dan monitoring tugas lapangan dengan alur kerja Agile Kanban', en: 'Field task distribution and tracking with Agile Kanban workflow' },
  create_sop: { id: 'Buat SOP Baru', en: 'Create New SOP' },
  create_task: { id: 'Tambah Tugas', en: 'Add Task' },
  total_sops: { id: 'Total Dokumen SOP', en: 'Total SOP Documents' },
  published_sops: { id: 'SOP Published', en: 'Published SOPs' },
  draft_sops: { id: 'SOP Draft / Archived', en: 'Draft / Archived SOPs' },
  total_steps: { id: 'Total Langkah Prosedur', en: 'Total Procedure Steps' },
  step_count: { id: 'Langkah Prosedur', en: 'Procedure Steps' },
  step_number: { id: 'Langkah', en: 'Step' },
  instruction: { id: 'Instruksi Kerja', en: 'Work Instruction' },
  notes_warning: { id: 'Catatan / Peringatan', en: 'Notes / Warnings' },
  read_checklist: { id: 'Baca Checklist', en: 'Read Checklist' },
  total_tasks: { id: 'Total Tugas', en: 'Total Tasks' },
  completed_tasks: { id: 'Tugas Selesai', en: 'Completed Tasks' },
  overdue_tasks: { id: 'Tugas Terlambat', en: 'Overdue Tasks' },
  velocity: { id: 'Velocity Story Points', en: 'Story Point Velocity' },
  story_points: { id: 'Story Points', en: 'Story Points' },
  due_date: { id: 'Tenggat Waktu', en: 'Due Date' },
  assigned_to: { id: 'Ditugaskan Ke', en: 'Assigned To' },
  session_link: { id: 'Terkait Sesi Tanam', en: 'Linked Planting Session' },
  sop_link: { id: 'Panduan SOP', en: 'Linked SOP Guide' },
  priority: { id: 'Prioritas', en: 'Priority' },
  overdue: { id: 'Terlambat', en: 'Overdue' },
  kanban_view: { id: 'Papan Kanban', en: 'Kanban Board' },
  table_view: { id: 'Tabel List', en: 'Table List' },
  kanban_open: { id: 'Open', en: 'Open' },
  kanban_set_sp: { id: 'Set Story Point', en: 'Set Story Point' },
  kanban_in_progress: { id: 'In Progress', en: 'In Progress' },
  kanban_resolve: { id: 'Resolve', en: 'Resolve' },
  kanban_in_review: { id: 'In Review', en: 'In Review' },
  kanban_complete: { id: 'Complete', en: 'Complete' },

  // --- Pilar Finance & Pembelian ---
  purchases_title: { id: 'Pembelian & Pengadaan Sarana', en: 'Purchases & Procurement' },
  purchases_subtitle: { id: 'Pencatatan nota pembelian barang, alokasi biaya HPP, dan sinkronisasi stok', en: 'Procurement invoice records, COGS allocation, and inventory stock sync' },
  purchase_number: { id: 'Nomor Nota', en: 'Invoice Number' },
  supplier: { id: 'Pemasok / Vendor', en: 'Supplier / Vendor' },
  item_name: { id: 'Nama Barang', en: 'Item Name' },
  unit_price: { id: 'Harga Satuan', en: 'Unit Price' },
  subtotal: { id: 'Subtotal', en: 'Subtotal' },
  global_discount: { id: 'Diskon Global Nota', en: 'Global Invoice Discount' },
  global_shipping: { id: 'Ongkir Global Nota', en: 'Global Invoice Shipping' },
  total_amount: { id: 'Total Pembayaran', en: 'Total Amount' },
  allocation_type: { id: 'Tipe Alokasi HPP', en: 'COGS Allocation Type' },
  allocation_direct: { id: 'Biaya Langsung (Sesi)', en: 'Direct Cost (Session)' },
  allocation_shared: { id: 'Biaya Bersama (Amortisasi)', en: 'Shared Cost (Amortized)' },
  allocation_asset: { id: 'Aset Tetap (Penyusutan)', en: 'Fixed Asset (Depreciated)' },
  allocation_days: { id: 'Durasi Alokasi (Hari)', en: 'Allocation Days' },
  daily_rate: { id: 'Laju Alokasi Harian', en: 'Daily Allocation Rate' },
  effective_unit_cost: { id: 'Harga Pokok Efektif', en: 'Effective Unit Cost' },

  // --- Penjualan & Piutang ---
  sales_title: { id: 'Penjualan Hasil Panen & Piutang', en: 'Harvest Sales & Receivables' },
  sales_subtitle: { id: 'Pencatatan transaksi penjualan panen, monitoring piutang dagang, dan subsidi', en: 'Harvest sales transaction logging, accounts receivable, and shipping subsidies' },
  sale_number: { id: 'Nomor Faktur Penjualan', en: 'Sales Invoice Number' },
  customer: { id: 'Pelanggan / Pembeli', en: 'Customer / Buyer' },
  requested_qty: { id: 'Kuantitas Dipesan', en: 'Requested Quantity' },
  realized_qty: { id: 'Kuantitas Dikirim', en: 'Realized Quantity' },
  fulfillment_rate: { id: 'Pemenuhan Pesanan', en: 'Fulfillment Rate' },
  sales_channel: { id: 'Kanal Penjualan', en: 'Sales Channel' },
  shipping_by: { id: 'Ongkir Ditanggung Oleh', en: 'Shipping Borne By' },
  shipping_by_buyer: { id: 'Pembeli (Ditagihkan)', en: 'Buyer (Invoiced)' },
  shipping_by_seller: { id: 'Penjual (Subsidi)', en: 'Seller (Subsidized)' },
  net_proceeds: { id: 'Penerimaan Kas Bersih', en: 'Net Proceeds' },
  status_order: { id: 'Pesanan Masuk', en: 'Order' },
  status_realized: { id: 'Terealisasi', en: 'Realized' },
  payment_paid: { id: 'Lunas', en: 'Paid' },
  payment_receivable: { id: 'Piutang', en: 'Receivable' },
  mark_as_paid: { id: 'Tandai Lunas', en: 'Mark as Paid' },
  mark_as_realized: { id: 'Realisasikan Pesanan', en: 'Realize Order' },
  tax: { id: 'Pajak & Fiskal', en: 'Tax & Fiscal' },
  audit: { id: 'Audit Trail Sistem', en: 'System Audit Trail' },
  ai_audit: { id: 'AI Audit Cerdas', en: 'AI Smart Audit' },

  // --- Pilar 5: Laporan, Audit Trail, & AI Audit ---
  reports_title: { id: 'Laporan Keuangan & Arus Kas', en: 'Financial & Cashflow Report' },
  reports_subtitle: { id: 'Rekapitulasi pemasukan penjualan dan pengeluaran belanja sarana kebun', en: 'Summary of harvest sales inflow and farm procurement outflow' },
  general_ledger: { id: 'Buku Besar Arus Kas', en: 'Cashflow General Ledger' },
  total_inflow: { id: 'Total Pemasukan Kas', en: 'Total Cash Inflow' },
  total_outflow: { id: 'Total Pengeluaran Kas', en: 'Total Cash Outflow' },
  net_cashflow: { id: 'Arus Kas Bersih', en: 'Net Cashflow' },
  cashflow_margin: { id: 'Margin Arus Kas', en: 'Cashflow Margin' },
  export_csv: { id: 'Ekspor CSV', en: 'Export CSV' },
  print_report: { id: 'Cetak Laporan', en: 'Print Report' },
  realized_only_hint: { id: 'Hanya Penjualan Realized', en: 'Realized Sales Only' },
  inflow_entry: { id: 'Pemasukan', en: 'Inflow' },
  outflow_entry: { id: 'Pengeluaran', en: 'Outflow' },

  // --- Pilar 5: Audit Trail ---
  audit_title: { id: 'Jejak Audit Aktivitas Sistem', en: 'System Activity Audit Trail' },
  audit_subtitle: { id: 'Rekam jejak perubahan data, mutasi transaksi, dan keamanan sistem', en: 'History of data changes, transaction mutations, and system security' },
  audit_diff: { id: 'Perbandingan Data (Diff)', en: 'Data Comparison (Diff)' },
  old_data: { id: 'Data Sebelumnya (Before)', en: 'Previous Data (Before)' },
  new_data: { id: 'Data Terbaru (After)', en: 'Current Data (After)' },
  performed_by: { id: 'Dilakukan Oleh', en: 'Performed By' },
  ip_address: { id: 'Alamat IP', en: 'IP Address' },
  refresh_logs: { id: 'Perbarui Log', en: 'Refresh Logs' },

  // --- Pilar 5: AI Audit Intelligence ---
  ai_audit_title: { id: 'AI Audit & Deteksi Anomali', en: 'AI Audit & Anomaly Detection' },
  ai_audit_subtitle: { id: 'Pemindaian cerdas anomali harga beli, HPP, margin tipis, dan stok kritis', en: 'Smart scanning for price spikes, COGS leaks, low margins, and critical stock' },
  health_score: { id: 'Skor Kesehatan Sistem', en: 'System Health Score' },
  run_scan: { id: 'Jalankan Pemindaian', en: 'Run Anomaly Scan' },
  last_scanned: { id: 'Pemindaian Terakhir', en: 'Last Scanned' },
  critical_issue: { id: 'Masalah Kritis', en: 'Critical Issue' },
  warning_issue: { id: 'Peringatan Operasional', en: 'Operational Warning' },
  optimization_issue: { id: 'Peluang Optimasi', en: 'Optimization Opportunity' },
  financial_impact: { id: 'Estimasi Dampak Finansial', en: 'Estimated Financial Impact' },
  ai_recommendation: { id: 'Rekomendasi Tindakan AI', en: 'AI Actionable Recommendation' },
  investigate: { id: 'Investigasi Masalah', en: 'Investigate Issue' },
  system_healthy: { id: 'Sistem Sangat Sehat', en: 'System Very Healthy' },
  system_needs_attention: { id: 'Perlu Atensi Operasional', en: 'Needs Operational Attention' },
  system_critical: { id: 'Status Kritis', en: 'Critical Condition' },

  // --- Analisa HPP & Unit Economics ---
  hpp_title: { id: 'Analisa HPP & Profitabilitas', en: 'COGS & Profitability Analysis' },
  hpp_subtitle: { id: 'Evaluasi realisasi harga pokok produksi, alokasi lubang tanam, dan unit economics', en: 'Evaluation of actual cost of goods sold, hole allocation, and unit economics' },
  cogs: { id: 'Harga Pokok Produksi (HPP)', en: 'Cost of Goods Sold (COGS)' },
  direct_cost: { id: 'Biaya Langsung', en: 'Direct Cost' },
  allocated_shared_cost: { id: 'Alokasi Biaya Bersama', en: 'Allocated Shared Cost' },
  allocated_asset_cost: { id: 'Penyusutan Aset', en: 'Asset Depreciation Cost' },
  allocated_cost: { id: 'Biaya Alokasi Prorata', en: 'Allocated Prorated Cost' },
  total_hpp: { id: 'Total HPP', en: 'Total COGS' },
  cost_per_kg: { id: 'Biaya Produksi / Kg', en: 'Production Cost / Kg' },
  net_revenue_per_kg: { id: 'Harga Jual Bersih / Kg', en: 'Net Selling Price / Kg' },
  profit_per_kg: { id: 'Margin Laba / Kg', en: 'Profit Margin / Kg' },
  profit_margin: { id: 'Margin Keuntungan', en: 'Profit Margin' },
  net_profit: { id: 'Laba Bersih', en: 'Net Profit' },
  net_loss: { id: 'Rugi Bersih', en: 'Net Loss' },
  waste_percentage: { id: 'Tingkat Mortalitas', en: 'Mortality Rate' },
  effective_yield: { id: 'Hasil Panen Efektif', en: 'Effective Yield' },
  lock_snapshot: { id: 'Kunci Snapshot Finansial', en: 'Lock Financial Snapshot' },

  // --- Perpajakan UMKM ---
  tax_title: { id: 'Manajemen Perpajakan UMKM', en: 'MSME Tax Management' },
  tax_subtitle: { id: 'Kalkulasi PPh Final UMKM otomatis, monitoring tenggat jatuh tempo, dan NTPN', en: 'Automatic MSME Final Tax calculation, deadline monitoring, and NTPN' },
  tax_rate: { id: 'Tarif Pajak', en: 'Tax Rate' },
  tax_amount: { id: 'Tagihan Pajak', en: 'Tax Bill Amount' },
  gross_revenue: { id: 'Omzet Bruto Realisasi', en: 'Gross Realized Turnover' },
  tax_period: { id: 'Masa Pajak', en: 'Tax Period' },
  deadline_date: { id: 'Tenggat Jatuh Tempo', en: 'Due Date' },
  days_remaining: { id: 'Sisa Hari', en: 'Days Remaining' },
  tax_paid: { id: 'Lunas Setor', en: 'Paid' },
  tax_unpaid: { id: 'Belum Disetor', en: 'Unpaid' },
  billing_code: { id: 'Kode Billing / NTPN', en: 'Billing Code / NTPN' },
  payment_date: { id: 'Tanggal Setor', en: 'Payment Date' },
  record_tax_payment: { id: 'Catat Pelunasan Pajak', en: 'Record Tax Payment' },
  tax_settings: { id: 'Pengaturan Tarif Pajak', en: 'Tax Rate Settings' },
  tax_warning_h7: { id: 'Segera Setor (H-7)', en: 'Urgent Payment (H-7)' },
  tax_overdue: { id: 'Jatuh Tempo Terlewat', en: 'Tax Overdue' },

  // --- Upgrade Pajak: Jenis Wajib Pajak, Kuota 500 Juta, & Panduan ---
  taxpayer_type: { id: 'Jenis Wajib Pajak', en: 'Taxpayer Type' },
  taxpayer_individual: { id: 'WP Orang Pribadi', en: 'Individual Taxpayer' },
  taxpayer_corporate: { id: 'WP Badan Usaha', en: 'Corporate Taxpayer' },
  taxpayer_individual_desc: {
    id: 'Bebas PPh Final 0,5% hingga omzet kumulatif Rp 500 Juta / tahun (UU HPP & PP 55/2022).',
    en: 'Exempt from 0.5% Final Income Tax up to Rp 500M cumulative annual turnover (UU HPP & PP 55/2022).',
  },
  taxpayer_corporate_desc: {
    id: 'PPh Final 0,5% dikenakan langsung sejak Rupiah pertama omzet (CV / PT / Koperasi / Firma).',
    en: '0.5% Final Income Tax applies from the first Rupiah of turnover (CV / PT / Cooperative / Firm).',
  },
  tax_free_threshold: { id: 'Batas Omzet Bebas Pajak Tahunan', en: 'Annual Tax-Free Turnover Threshold' },
  tax_exempt: { id: 'Bebas Pajak', en: 'Tax Exempt' },
  tax_exempt_banner_title: { id: 'Bebas Pajak — Di Bawah Batas Omzet Rp 500 Juta', en: 'Tax Exempt — Below Rp 500M Turnover Threshold' },
  ytd_cumulative_revenue: { id: 'Omzet Kumulatif Tahunan (YTD)', en: 'Year-to-Date (YTD) Cumulative Revenue' },
  remaining_tax_free_quota: { id: 'Sisa Kuota Bebas Pajak', en: 'Remaining Tax-Free Quota' },
  taxable_revenue_dpp: { id: 'Omzet Kena Pajak (DPP)', en: 'Taxable Revenue (Tax Base)' },
  quota_near_limit: { id: 'Mendekati batas omzet kena pajak', en: 'Approaching taxable turnover threshold' },
  quota_exceeded: { id: 'Batas Rp 500 Juta terlampaui — PPh 0,5% aktif', en: 'Rp 500M threshold exceeded — 0.5% tax active' },
  tax_guide_button: { id: 'Panduan & Dasar Hukum', en: 'Tax Guide & Legal Basis' },
  tax_guide_title: { id: 'Panduan Dasar Hukum & Tata Cara Bayar Pajak', en: 'Legal Basis & Tax Payment Guide' },
  tax_legal_references: { id: 'Dasar Hukum & Portal Resmi', en: 'Legal Basis & Official Portals' },
  tax_payment_steps: { id: '4 Langkah Cara Bayar Pajak (e-Billing)', en: '4 Steps to Pay Tax (e-Billing)' },

  // --- Istilah Agronomi & Gudang Spesifik ---
  hst: { id: 'HST', en: 'DAT' }, // Hari Setelah Tanam <-> Days After Transplanting
  dat: { id: 'HST', en: 'DAT' },
  air_toren: { id: 'Air Toren', en: 'Nutrient Tank Water' },
  lubang_tanam: { id: 'Lubang Tanam', en: 'Planting Holes' },
  stok_opname: { id: 'Stok Opname', en: 'Stock Take' },
  hpp: { id: 'HPP', en: 'COGS' }, // Harga Pokok Penjualan <-> Cost of Goods Sold
  fase_semai: { id: 'Fase Semai', en: 'Nursery Phase' },
  fase_vegetatif: { id: 'Fase Vegetatif', en: 'Vegetative Phase' },
  fase_generatif: { id: 'Fase Generatif', en: 'Generative Phase' },
  fase_panen: { id: 'Fase Panen', en: 'Harvest Phase' },
  target_panen: { id: 'Target Panen', en: 'Harvest Target' },
  survival_rate: { id: 'Tingkat Kelangsungan Hidup', en: 'Survival Rate' },
  mortality: { id: 'Mortalitas', en: 'Mortality' },
  saleable: { id: 'Hasil Layak Jual', en: 'Saleable Yield' },

  // --- UI Core ---
  system_online: { id: 'Sistem Online', en: 'System Online' },
  search_menu: { id: 'Cari menu...', en: 'Search menu...' },
  search_placeholder: { id: 'Cari menu atau navigasi modul...', en: 'Search menu or module navigation...' },
  menu_search_results: { id: 'Hasil Pencarian Menu', en: 'Menu Search Results' },
  modules_found: { id: 'modul ditemukan', en: 'modules found' },
  no_matching_menu: { id: 'Tidak ada menu atau modul yang cocok dengan kata kunci', en: 'No matching menu or module found for keyword' },
  try_other_keywords: { id: 'Coba cari dengan istilah lain dalam Bahasa Indonesia atau Inggris.', en: 'Try searching with other terms in Indonesian or English.' },
  nav_hints: { id: 'Navigasi: [↑ / ↓ Pindah] [↵ Buka] [ESC Batal]', en: 'Navigation: [↑ / ↓ Move] [↵ Open] [ESC Cancel]' },
  selected_hint: { id: 'Tekan Enter untuk membuka', en: 'Press Enter to open' },
  welcome_back: { id: 'Selamat Datang', en: 'Welcome Back' },
  sign_in_sub: { id: 'Masuk untuk mengelola operasional kebun cerdas Anda.', en: 'Sign in to manage your smart farm operations.' },
  open_dashboard: { id: 'Buka Dashboard', en: 'Open Dashboard' },
  sign_in: { id: 'Masuk ke Dashboard', en: 'Sign In to Dashboard' },
  sign_out: { id: 'Keluar', en: 'Sign Out' },
  home: { id: 'Home', en: 'Home' },
  features: { id: 'Fitur', en: 'Features' },
  loading: { id: 'Memuat...', en: 'Loading...' },
  save: { id: 'Simpan', en: 'Save' },
  cancel: { id: 'Batal', en: 'Cancel' },
  close: { id: 'Tutup', en: 'Close' },

  // --- Executive Dashboard 5-Pilar ---
  dashboard_title: { id: 'Executive Command Center', en: 'Executive Command Center' },
  dashboard_subtitle: { id: 'Ringkasan performa finansial, operasional 5-pilar, telemetri, dan tata kelola tugas', en: 'Summary of financial performance, 5-pillar operations, telemetry, and task governance' },
  cash_balance: { id: 'Saldo Kas Bersih', en: 'Net Cash Balance' },
  total_realized_revenue: { id: 'Omzet Terealisasi', en: 'Realized Revenue' },
  total_receivables: { id: 'Piutang Penjualan', en: 'Sales Receivables' },
  warehouse_valuation: { id: 'Valuasi Aset Gudang', en: 'Warehouse Asset Valuation' },
  active_sessions: { id: 'Sesi Tanam Aktif', en: 'Active Planting Sessions' },
  total_population: { id: 'Populasi Bibit Tanaman', en: 'Total Plant Population' },
  active_locations: { id: 'Unit Lahan Aktif', en: 'Active Farm Units' },
  system_health: { id: 'Kesehatan Sistem AI', en: 'AI System Health' },
  business_growth_analysis: { id: 'Tren Pertumbuhan Bisnis (6 Bulan)', en: 'Business Growth Trend (6 Months)' },
  sales_inflow: { id: 'Penjualan Bersih (Inflow)', en: 'Net Sales (Inflow)' },
  procurement_outflow: { id: 'Biaya Pengadaan (Outflow)', en: 'Procurement Costs (Outflow)' },
  operational_alerts: { id: 'Peringatan Operasional Kebun', en: 'Farm Operational Alerts' },
  unreported_sessions_today: { id: 'Sesi Belum Lapor Hari Ini', en: 'Unreported Sessions Today' },
  critical_stock_warning: { id: 'Peringatan Stok Kritis', en: 'Critical Stock Alert' },
  allocation_expiry_warning: { id: 'Masa Alokasi Segera Habis', en: 'Expiring Cost Allocations' },
  all_operations_healthy: { id: 'Seluruh Operasional Kebun Berjalan Prima', en: 'All Farm Operations Running Smoothly' },
  session_efficiency: { id: 'Efisiensi Pertumbuhan Sesi', en: 'Session Growth Efficiency' },
  days_remaining_harvest: { id: 'Sisa Hari Menuju Panen', en: 'Days Left to Harvest' },
  ready_to_harvest: { id: 'Siap Panen', en: 'Ready to Harvest' },
  farm_health_realtime: { id: 'Kesehatan Telemetri & AI', en: 'Telemetry Health & AI' },
  target_ideal_ph: { id: 'Rentang Target Ideal pH', en: 'Target Ideal pH Range' },
  target_ideal_ppm: { id: 'Rentang Target Ideal PPM', en: 'Target Ideal PPM Range' },
  quick_task_title: { id: 'Tugas Lapangan Prioritas', en: 'Priority Farm Tasks' },
  quick_add_task: { id: 'Tambah Tugas Cepat', en: 'Quick Add Task' },
  mark_task_complete: { id: 'Tandai Selesai', en: 'Mark Complete' },
  input_sensor_now: { id: 'Input Sensor Sekarang', en: 'Log Sensor Now' },
  restock_now: { id: 'Pesan Restock', en: 'Order Restock' },

  // --- Halaman Profil & Keamanan Akun (/profile) ---
  my_profile: { id: 'Profil Saya', en: 'My Profile' },
  profile_security_title: { id: 'Profil & Keamanan Akun', en: 'Profile & Account Security' },
  profile_security_subtitle: {
    id: 'Kelola informasi identitas pribadi dan keamanan kata sandi akun Anda secara mandiri',
    en: 'Manage your personal identity information and account password security',
  },
  personal_information: { id: 'Informasi Pribadi', en: 'Personal Information' },
  personal_information_desc: {
    id: 'Perbarui nama tampilan dan alamat email aktif akun Anda',
    en: 'Update your display name and active email address',
  },
  full_name: { id: 'Nama Lengkap', en: 'Full Name' },
  email_address: { id: 'Alamat Email', en: 'Email Address' },
  readonly_admin_hint: {
    id: 'Hubungi Administrator untuk mengubah username atau peran akses.',
    en: 'Contact Administrator to change your username or access role.',
  },
  save_profile: { id: 'Simpan Perubahan Profil', en: 'Save Profile Changes' },
  account_security: { id: 'Keamanan & Ganti Password', en: 'Security & Change Password' },
  change_password: { id: 'Ganti Password', en: 'Change Password' },
  current_password: { id: 'Password Saat Ini', en: 'Current Password' },
  new_password: { id: 'Password Baru', en: 'New Password' },
  confirm_new_password: { id: 'Konfirmasi Password Baru', en: 'Confirm New Password' },
  update_password: { id: 'Perbarui Password', en: 'Update Password' },
  password_strength: { id: 'Kekuatan Password', en: 'Password Strength' },
  strength_weak: { id: 'Lemah', en: 'Weak' },
  strength_medium: { id: 'Sedang', en: 'Medium' },
  strength_strong: { id: 'Kuat', en: 'Strong' },
  registered_since: { id: 'Terdaftar Sejak', en: 'Registered Since' },
  last_updated: { id: 'Terakhir Diperbarui', en: 'Last Updated' },
  manage_profile: { id: 'Kelola Profil & Keamanan Akun', en: 'Manage Profile & Account Security' },

  // --- Identitas & Rekening Usaha (/masters/company) ---
  company_profile: { id: 'Identitas Usaha', en: 'Company Profile' },
  company_profile_title: { id: 'Identitas & Rekening Usaha', en: 'Business Identity & Bank Account' },
  company_profile_subtitle: {
    id: 'Pengaturan kop resmi, legalitas opsional, dan rekening transfer untuk dokumen cetak',
    en: 'Configure official letterhead, optional legal IDs, and bank details for printed documents',
  },
  business_identity_section: { id: 'Identitas & Kontak Usaha', en: 'Business Identity & Contact' },
  legal_tax_section: { id: 'Legalitas & Perpajakan (Opsional)', en: 'Legal & Tax IDs (Optional)' },
  bank_invoice_section: { id: 'Rekening Pembayaran & Footer Invoice', en: 'Payment Account & Invoice Footer' },
  live_letterhead_preview: { id: 'Live Preview Kop Dokumen', en: 'Live Letterhead Preview' },
  save_company_profile: { id: 'Simpan Identitas Usaha', en: 'Save Business Profile' },

  // --- Cetak Invoice & Surat Jalan (/finance/sales) ---
  print_invoice: { id: 'Cetak Invoice', en: 'Print Invoice' },
  print_delivery_note: { id: 'Cetak Surat Jalan', en: 'Print Delivery Note' },
  invoice_doc_title: { id: 'INVOICE / FAKTUR PENJUALAN', en: 'SALES INVOICE' },
  delivery_note_doc_title: { id: 'SURAT JALAN / BUKTI PENGIRIMAN', en: 'DELIVERY NOTE' },
  free_shipping_subsidy: { id: 'Gratis Ongkir (Subsidi Penjual)', en: 'Free Shipping (Seller Subsidy)' },
  payment_transfer_info: { id: 'Instruksi Pembayaran Transfer', en: 'Bank Transfer Instructions' },

  // --- Rekap SPT Tahunan (/finance/tax) ---
  annual_spt_recap: { id: 'Rekap SPT Tahunan', en: 'Annual Tax Recap (SPT)' },
  annual_spt_title: {
    id: 'Rekapitulasi Peredaran Bruto & PPh Final Tahun Pajak',
    en: 'Annual Gross Turnover & Final Tax Recap for Tax Year',
  },
  export_csv_spt: { id: 'Export CSV (Excel / SPT)', en: 'Export CSV (Excel / SPT)' },
  print_save_pdf: { id: 'Cetak / Simpan PDF', en: 'Print / Save PDF' },

  // --- Landing Page Showcase & Navbar/Footer ---
  sign_in_short: { id: 'Masuk', en: 'Sign In' },
  nav_pillars: { id: '5 Pilar', en: '5 Pillars' },
  nav_workflow: { id: 'Alur Kerja', en: 'Workflow' },
  nav_architecture: { id: 'Arsitektur', en: 'Architecture' },
  hero_badge: {
    id: 'Smart Agriculture ERP • Arsitektur 5 Pilar',
    en: 'Smart Agriculture ERP • 5-Pillar Architecture',
  },
  hero_title_line1: {
    id: 'Pertanian Presisi dari Bibit hingga',
    en: 'Precision Farming from Seedlings to',
  },
  hero_title_highlight: {
    id: 'Laporan Keuangan & Pajak',
    en: 'Financial Reports & Tax Compliance',
  },
  hero_subtitle: {
    id: 'Kelola kebun aeroponik & hidroponik secara terpadu: telemetri harian, gudang Moving Average Cost, HPP prorata, cetak Invoice & Surat Jalan, PPh Final UMKM, hingga AI Audit dalam satu platform.',
    en: 'Manage aeroponic & hydroponic farms end-to-end: daily telemetry, Moving Average Cost inventory, prorated COGS, printable Invoices & Delivery Notes, MSME tax, and AI Audit in one platform.',
  },
  explore_pillars: { id: 'Eksplorasi 5 Pilar', en: 'Explore 5 Pillars' },
  pillars_section_title: {
    id: 'Satu Platform untuk Seluruh Siklus Agribisnis',
    en: 'One Platform for the Entire Agribusiness Lifecycle',
  },
  pillars_section_subtitle: {
    id: 'Lima pilar domain terintegrasi plus Executive Command Center untuk operasional kebun yang terukur dan akuntabel.',
    en: 'Five integrated domain pillars plus an Executive Command Center for measurable, accountable farm operations.',
  },
  workflow_section_title: {
    id: 'Alur Kerja Terintegrasi: Farm-to-Finance',
    en: 'Integrated Workflow: Farm-to-Finance',
  },
  workflow_section_subtitle: {
    id: 'Data mengalir otomatis lintas modul tanpa input ganda, dari penjadwalan tanam hingga pelaporan pajak tahunan.',
    en: 'Data flows automatically across modules with zero double-entry, from planting schedules to annual tax reporting.',
  },
  arch_section_title: {
    id: 'Fondasi Rekayasa Berstandar Enterprise',
    en: 'Enterprise-Grade Engineering Foundation',
  },
  arch_section_subtitle: {
    id: 'Dibangun dengan fokus pada akurasi finansial, keamanan akses berlapis, dan performa responsif.',
    en: 'Built with a focus on financial precision, fail-closed security, and responsive performance.',
  },
  cta_final_title: {
    id: 'Siap Mengelola Kebun Presisi Secara Terukur?',
    en: 'Ready to Manage Your Precision Farm Measurably?',
  },
  cta_final_subtitle: {
    id: 'Jelajahi Executive Dashboard 5-Pilar dan rasakan integrasi operasional kebun hingga laporan keuangan secara langsung.',
    en: 'Explore the 5-Pillar Executive Dashboard and experience seamless farm-to-finance operations firsthand.',
  },
  login_portal: { id: 'Login Portal', en: 'Login Portal' },
} as const;

export type DictionaryKey = keyof typeof DICTIONARY;

/**
 * Peta sinonim bilingual & kata kunci pencarian per rute modul
 * Memungkinkan pengguna mencari modul dengan kata kunci ID maupun EN (Simulasi 2 PRD).
 */
export const MODULE_SYNONYMS: Record<string, ModuleBilingualMeta> = {
  '/dashboard': {
    id: 'Executive Dashboard',
    en: 'Executive Dashboard',
    keywords: ['dashboard', 'beranda', 'command', 'center', 'ringkasan', 'kpi', 'omzet', 'kas', 'grafik', 'peringatan', 'alert', 'tugas', 'hst'],
  },
  '/profile': {
    id: 'Profil & Keamanan Akun',
    en: 'Profile & Account Security',
    keywords: ['profil', 'profile', 'akun', 'account', 'password', 'sandi', 'ganti', 'keamanan', 'security', 'email', 'nama'],
  },
  '/production/sessions': {
    id: 'Sesi Tanam',
    en: 'Planting Sessions',
    keywords: ['sesi', 'tanam', 'sessions', 'planting', 'musim', 'batch', 'hst', 'dat', 'panen', 'bibit', 'produksi'],
  },
  '/production/daily-readings': {
    id: 'Catatan Harian',
    en: 'Daily Readings',
    keywords: ['catatan', 'harian', 'daily', 'readings', 'telemetri', 'sensor', 'ppm', 'ph', 'suhu', 'nutrisi', 'monitoring', 'input'],
  },
  '/production/inventory': {
    id: 'Inventori & Gudang',
    en: 'Inventory & Warehouse',
    keywords: ['inventori', 'inventory', 'gudang', 'warehouse', 'stok', 'stock', 'opname', 'take', 'saldo', 'mutasi', 'kartu'],
  },
  '/masters/plant': {
    id: 'Tanaman & Varietas',
    en: 'Plants & Varieties',
    keywords: ['tanaman', 'plant', 'varietas', 'variety', 'benih', 'bibit', 'nutrisi', 'parameter', 'target'],
  },
  '/masters/locations': {
    id: 'Lokasi Kebun',
    en: 'Farm Locations',
    keywords: ['lokasi', 'location', 'lahan', 'greenhouse', 'zona', 'blok', 'kebun', 'farm'],
  },
  '/masters/installations': {
    id: 'Unit Instalasi',
    en: 'Installation Units',
    keywords: ['instalasi', 'installation', 'meja', 'nft', 'rak', 'sistem', 'lubang'],
  },
  '/masters/items': {
    id: 'Katalog Barang',
    en: 'Item Catalog',
    keywords: ['barang', 'items', 'kategori', 'category', 'produk', 'alat', 'pupuk', 'sku'],
  },
  '/masters/suppliers': {
    id: 'Pemasok & Vendor',
    en: 'Suppliers & Vendors',
    keywords: ['pemasok', 'supplier', 'vendor', 'kontak', 'rekanan'],
  },
  '/masters/customers': {
    id: 'Pelanggan & Pembeli',
    en: 'Customers & Buyers',
    keywords: ['pelanggan', 'customer', 'buyer', 'pembeli', 'klien'],
  },
  '/masters/company': {
    id: 'Identitas & Rekening Usaha',
    en: 'Company Profile & Bank',
    keywords: ['company', 'perusahaan', 'usaha', 'identitas', 'kop', 'rekening', 'bank', 'npwp', 'nib', 'invoice', 'surat jalan'],
  },
  '/masters/users': {
    id: 'Pengguna Sistem',
    en: 'System Users',
    keywords: ['pengguna', 'user', 'operator', 'akun', 'login', 'admin'],
  },
  '/masters/roles': {
    id: 'Peran & Hak Akses',
    en: 'Roles & Permissions',
    keywords: ['peran', 'role', 'hak', 'akses', 'permission', 'rbac'],
  },
  '/masters/modules': {
    id: 'Modul Sistem',
    en: 'System Modules',
    keywords: ['modul', 'module', 'menu', 'navigasi', 'sistem', 'pengaturan'],
  },
  '/plan/sop': {
    id: 'SOP Kebun',
    en: 'Farm SOP',
    keywords: ['sop', 'prosedur', 'standar', 'panduan', 'langkah', 'instruksi', 'versi', 'checklist'],
  },
  '/plan/tasks': {
    id: 'Tugas & Kanban',
    en: 'Tasks & Kanban',
    keywords: ['tugas', 'tasks', 'kanban', 'papan', 'story points', 'sp', 'prioritas', 'overdue', 'tenggat', 'agile'],
  },
  '/finance/purchases': {
    id: 'Pembelian & Pengadaan',
    en: 'Purchases & Procurement',
    keywords: ['pembelian', 'purchases', 'pengadaan', 'procurement', 'nota', 'supplier', 'pemasok', 'biaya', 'cost', 'alokasi', 'direct', 'shared', 'asset'],
  },
  '/finance/sales': {
    id: 'Penjualan Panen',
    en: 'Harvest Sales',
    keywords: ['penjualan', 'sales', 'panen', 'harvest', 'invoice', 'piutang', 'receivable', 'lunas', 'paid', 'customer', 'omzet', 'revenue', 'subsidi'],
  },
  '/finance/hpp': {
    id: 'Analisa HPP',
    en: 'COGS Analysis',
    keywords: ['hpp', 'cogs', 'analisa', 'analysis', 'realisasi', 'rhpp', 'profit', 'laba', 'rugi', 'margin', 'unit', 'economics', 'biaya'],
  },
  '/finance/tax': {
    id: 'Perpajakan UMKM',
    en: 'MSME Tax',
    keywords: ['pajak', 'tax', 'pph', 'final', 'umkm', 'fiskal', 'omzet', 'billing', 'ntpn', 'jatuh', 'tempo'],
  },
  '/reports/summary': {
    id: 'Laporan Arus Kas',
    en: 'Cashflow Summary',
    keywords: ['laporan', 'reports', 'arus kas', 'cashflow', 'buku besar', 'ledger', 'inflow', 'outflow', 'pemasukan', 'pengeluaran', 'saldo', 'rekapitulasi'],
  },
  '/reports/audit': {
    id: 'Audit Trail Sistem',
    en: 'System Audit Trail',
    keywords: ['audit', 'trail', 'log', 'aktivitas', 'mutasi', 'history', 'riwayat', 'diff', 'perubahan', 'security', 'keamanan'],
  },
  '/reports/ai-audit': {
    id: 'AI Audit Cerdas',
    en: 'AI Smart Audit',
    keywords: ['ai', 'audit', 'anomali', 'anomaly', 'health score', 'diagnostik', 'intelligence', 'kebocoran', 'fraud', 'rugi', 'spike'],
  },
};

/**
 * Normalisasi teks untuk pencarian kamus
 */
const normalizeText = (text: string): string => {
  return text.trim().toLowerCase().replace(/[\s\-_]+/g, '_');
};

/**
 * Mencari terjemahan suatu teks dari kamus inti Lapisan 1.
 * Jika ditemukan, kembalikan hasil terjemahan dengan flag noTranslate=true agar terlindungi dari mutasi DOM Google.
 */
export const resolveHybridTranslation = (
  rawText: string,
  lang: AppLocale
): HybridTranslationResult => {
  if (!rawText) return { text: '', noTranslate: false };

  const normKey = normalizeText(rawText);

  if (normKey in DICTIONARY) {
    const entry = DICTIONARY[normKey as DictionaryKey];
    return {
      text: entry[lang],
      noTranslate: true,
    };
  }

  // Cek pencarian kata per kata untuk istilah agronomi umum
  const lower = rawText.toLowerCase();
  if (lower === 'hst') return { text: lang === 'en' ? 'DAT' : 'HST', noTranslate: true };
  if (lower === 'dat') return { text: lang === 'en' ? 'DAT' : 'HST', noTranslate: true };
  if (lower === 'hpp') return { text: lang === 'en' ? 'COGS' : 'HPP', noTranslate: true };
  if (lower === 'stok opname') return { text: lang === 'en' ? 'Stock Take' : 'Stok Opname', noTranslate: true };
  if (lower === 'lubang tanam') return { text: lang === 'en' ? 'Planting Holes' : 'Lubang Tanam', noTranslate: true };

  // Fallback: Jika tidak ada di kamus prioritas, biarkan teks asli dan serahkan ke Lapisan 2 (Auto-DOM)
  return {
    text: rawText,
    noTranslate: false,
  };
};
