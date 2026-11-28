/**
 * Helper untuk mentranslasikan dan mengekstrak pesan error ramah pengguna (human-friendly domain error).
 * Digunakan secara konsisten di seluruh modul agritech-frontend agar tidak ada kebocoran pesan teknis database/sistem.
 */

/**
 * Mentranslasikan pesan error teknis database (PostgreSQL SQLSTATE 23503, 23505, 23514, dll),
 * jaringan, atau status code HTTP menjadi kalimat Bahasa Indonesia bisnis yang ramah pengguna.
 */
export const humanizeTechnicalErrorMessage = (
  rawMessage: string,
  defaultMessage = "Terjadi kesalahan pada sistem"
): string => {
  if (!rawMessage || typeof rawMessage !== "string") {
    return defaultMessage;
  }

  const trimmed = rawMessage.trim();
  const lower = trimmed.toLowerCase();

  // 1. Foreign Key Constraint Violation (SQLSTATE 23503)
  if (
    lower.includes("violates foreign key constraint") ||
    lower.includes("foreign key constraint violation") ||
    lower.includes("foreign key constraint")
  ) {
    if (
      lower.includes("purchase_items_session_id_fkey") ||
      (lower.includes("planting_sessions") && lower.includes("purchase_items"))
    ) {
      return "Sesi tanam tidak dapat dihapus karena sudah memiliki riwayat alokasi biaya pada transaksi Pembelian. Hapus atau ubah alokasi nota pembelian terkait terlebih dahulu.";
    }

    if (
      lower.includes("sales_session_id_fkey") ||
      (lower.includes("planting_sessions") && lower.includes("sales"))
    ) {
      return "Sesi tanam tidak dapat dihapus karena sudah memiliki riwayat transaksi Penjualan hasil panen.";
    }

    if (lower.includes("daily_readings_session_id_fkey")) {
      return "Sesi tanam tidak dapat dihapus karena sudah memiliki catatan monitoring sensor harian.";
    }

    if (lower.includes("planting_sessions_plant_type_id_fkey")) {
      return "Komoditas tanaman tidak dapat dihapus karena masih digunakan pada sesi tanam. Nonaktifkan tanaman sebagai alternatif.";
    }

    if (
      lower.includes("planting_sessions_installation_id_fkey") ||
      lower.includes("inventory_ledgers_installation_id_fkey")
    ) {
      return "Unit instalasi tidak dapat dihapus karena masih digunakan pada sesi tanam atau riwayat mutasi gudang.";
    }

    if (lower.includes("installations_location_id_fkey")) {
      return "Lokasi kebun tidak dapat dihapus karena masih memiliki unit instalasi terdaftar. Pindahkan atau hapus unit instalasi terlebih dahulu.";
    }

    if (
      lower.includes("planting_sessions_location_id_fkey") ||
      lower.includes("purchase_headers_location_id_fkey") ||
      lower.includes("sales_location_id_fkey")
    ) {
      return "Lokasi kebun tidak dapat dihapus karena masih digunakan oleh unit instalasi, sesi tanam, atau transaksi keuangan.";
    }

    if (lower.includes("master_items_category_id_fkey")) {
      return "Kategori barang tidak dapat dihapus karena masih memiliki katalog barang terdaftar. Pindahkan atau hapus barang terkait terlebih dahulu.";
    }

    if (
      lower.includes("purchase_items_item_id_fkey") ||
      lower.includes("inventory_ledgers_item_id_fkey")
    ) {
      return "Barang tidak dapat dihapus karena sudah memiliki riwayat transaksi pembelian atau mutasi kartu stok gudang. Nonaktifkan status barang sebagai alternatif.";
    }

    if (
      lower.includes("inventory_ledgers_supplier_id_fkey") ||
      lower.includes("purchase_headers_supplier_id_fkey")
    ) {
      return "Data pemasok tidak dapat dihapus karena sudah memiliki riwayat transaksi pengadaan atau mutasi gudang. Nonaktifkan pemasok sebagai alternatif.";
    }

    if (
      lower.includes("inventory_ledgers_customer_id_fkey") ||
      lower.includes("sales_customer_id_fkey")
    ) {
      return "Data pelanggan tidak dapat dihapus karena sudah memiliki riwayat transaksi penjualan atau mutasi gudang. Nonaktifkan pelanggan sebagai alternatif.";
    }

    if (
      lower.includes("users_role_id_fkey") ||
      lower.includes("role_module_permissions_role_id_fkey")
    ) {
      return "Peran (Role) tidak dapat dihapus karena masih digunakan oleh akun pengguna aktif.";
    }

    if (
      lower.includes("system_modules_group_id_fkey") ||
      lower.includes("role_module_permissions_module_group_id_fkey")
    ) {
      return "Grup navigasi tidak dapat dihapus karena masih memiliki modul sistem di dalamnya.";
    }

    if (
      lower.includes("system_modules_parent_id_fkey") ||
      lower.includes("role_module_permissions_module_id_fkey")
    ) {
      return "Modul sistem tidak dapat dihapus karena masih memiliki sub-modul atau terhubung dengan pengaturan hak akses.";
    }

    return "Data ini tidak dapat dihapus atau diubah karena masih terhubung dengan transaksi atau data lain di dalam sistem. Nonaktifkan data atau hapus transaksi terkait terlebih dahulu.";
  }

  // 2. Unique Constraint Violation (SQLSTATE 23505)
  if (
    lower.includes("duplicate key value") ||
    lower.includes("violates unique constraint") ||
    lower.includes("unique constraint")
  ) {
    if (lower.includes("roles_name_key")) {
      return "Nama peran (Role) tersebut sudah terdaftar. Gunakan nama peran lain.";
    }
    if (lower.includes("users_username_key")) {
      return "Username tersebut sudah digunakan oleh akun lain. Silakan pilih username yang berbeda.";
    }
    if (lower.includes("users_email_key")) {
      return "Alamat email tersebut sudah terdaftar pada akun lain.";
    }
    if (lower.includes("idx_role_module")) {
      return "Pengaturan hak akses untuk modul dan peran ini sudah terdaftar.";
    }
    if (lower.includes("uq_plant_types_name_variety")) {
      return "Kombinasi nama komoditas dan varietas tanaman tersebut sudah terdaftar di katalog.";
    }
    if (lower.includes("uq_locations_name")) {
      return "Nama lokasi kebun tersebut sudah terdaftar. Gunakan nama lokasi yang berbeda.";
    }
    if (lower.includes("uq_installations_location_name")) {
      return "Nama unit instalasi tersebut sudah digunakan pada lokasi kebun yang dipilih.";
    }
    if (lower.includes("uq_item_categories_name_lower")) {
      return "Nama kategori barang tersebut sudah ada. Gunakan nama kategori lain.";
    }
    if (lower.includes("uq_master_items_name_lower")) {
      return "Nama barang tersebut sudah terdaftar di katalog master barang.";
    }
    if (lower.includes("uq_suppliers_name_lower")) {
      return "Nama pemasok (supplier) tersebut sudah terdaftar di direktori.";
    }
    if (lower.includes("uq_customers_name_lower")) {
      return "Nama pelanggan (customer) tersebut sudah terdaftar di direktori.";
    }
    if (lower.includes("uq_sop_steps_order")) {
      return "Nomor urut langkah prosedur (SOP) tidak boleh ganda dalam satu dokumen SOP.";
    }
    if (lower.includes("purchase_headers_invoice_number_key")) {
      return "Nomor nota pembelian (Invoice) tersebut sudah tercatat di sistem. Gunakan nomor nota yang unik.";
    }
    if (lower.includes("sales_sale_number_key")) {
      return "Nomor faktur penjualan tersebut sudah tercatat di sistem. Gunakan nomor faktur yang unik.";
    }
    if (lower.includes("uq_tax_reports_period")) {
      return "Laporan pajak untuk periode bulan dan tahun tersebut sudah tercatat di sistem.";
    }

    return "Data dengan nama, nomor, atau kode tersebut sudah terdaftar di dalam sistem (duplikat).";
  }

  // 3. Check Constraint Violation (SQLSTATE 23514)
  if (
    lower.includes("violates check constraint") ||
    lower.includes("check constraint")
  ) {
    if (
      lower.includes("chk_master_items_current_stock") ||
      lower.includes("chk_inventory_balances_non_negative")
    ) {
      return "Jumlah stok barang di gudang tidak mencukupi untuk transaksi ini.";
    }
    if (
      lower.includes("chk_session_dates") ||
      lower.includes("chk_session_est_harvest")
    ) {
      return "Urutan tanggal semai, tanggal mulai tanam, atau estimasi panen tidak valid.";
    }
    if (
      lower.includes("chk_purchase_headers_discount_le_sub") ||
      lower.includes("chk_sales_discount_le_gross")
    ) {
      return "Nilai potongan diskon tidak boleh melebihi subtotal transaksi.";
    }

    return "Data yang dimasukkan tidak memenuhi aturan validasi bisnis sistem. Periksa kembali nilai angka dan pilihan status Anda.";
  }

  // 4. Not-Null Constraint Violation (SQLSTATE 23502)
  if (
    lower.includes("violates not-null constraint") ||
    lower.includes("not-null constraint") ||
    lower.includes("null value in column")
  ) {
    return "Terdapat kolom wajib diisi yang masih kosong. Mohon lengkapi seluruh kolom bertanda bintang (*).";
  }

  // 5. Numeric Overflow (SQLSTATE 22003)
  if (
    lower.includes("numeric field overflow") ||
    lower.includes("value out of range")
  ) {
    return "Nilai angka yang dimasukkan terlalu besar dan melebihi batas maksimum sistem.";
  }

  // 6. String Data Right Truncation (SQLSTATE 22001)
  if (
    lower.includes("value too long for type") ||
    lower.includes("string data right truncation")
  ) {
    return "Teks yang dimasukkan terlalu panjang dan melebihi batas maksimum karakter yang diizinkan.";
  }

  // 7. Invalid Text Representation (SQLSTATE 22P02)
  if (lower.includes("invalid input syntax for")) {
    return "Format data atau angka yang dikirimkan tidak valid.";
  }

  // 8. Network & Connection Failures
  if (
    lower === "network error" ||
    lower.includes("econnrefused") ||
    lower.includes("failed to fetch") ||
    lower.includes("networkerror")
  ) {
    return "Tidak dapat terhubung ke server. Pastikan layanan backend aktif dan koneksi jaringan Anda stabil.";
  }

  if (lower.includes("timeout of") || lower.includes("etimedout")) {
    return "Waktu tunggu koneksi ke server habis (Timeout). Silakan coba beberapa saat lagi.";
  }

  // 9. Generic HTTP Status Code Messages
  if (lower.includes("request failed with status code 403")) {
    return "Anda tidak memiliki izin (hak akses) untuk melakukan tindakan ini.";
  }

  if (lower.includes("request failed with status code 404")) {
    return "Data atau layanan yang diminta tidak ditemukan di server.";
  }

  if (
    lower.includes("request failed with status code 500") ||
    lower.includes("request failed with status code 502") ||
    lower.includes("request failed with status code 503") ||
    lower.includes("database connection failed")
  ) {
    return "Terjadi gangguan pada server saat memproses permintaan Anda. Silakan coba lagi.";
  }

  if (
    lower.includes("request failed with status code 400") ||
    lower.includes("request failed with status code 409") ||
    lower.includes("request failed with status code 422")
  ) {
    return (
      (defaultMessage && defaultMessage !== "Terjadi kesalahan pada sistem"
        ? defaultMessage
        : "") ||
      "Permintaan ditolak karena data tidak valid atau masih berelasi dengan data lain."
    );
  }

  if (lower.includes("request failed with status code")) {
    return (
      (defaultMessage && defaultMessage !== "Terjadi kesalahan pada sistem"
        ? defaultMessage
        : "") || "Operasi gagal diproses oleh server."
    );
  }

  return trimmed || defaultMessage;
};

/**
 * Helper untuk mengekstrak pesan error dari respons Axios atau objek error generic.
 * Digunakan secara konsisten di seluruh modul untuk menyajikan feedback yang ramah pengguna.
 */
export const extractErrorMessage = (
  err: unknown,
  defaultMessage = "Terjadi kesalahan pada sistem"
): string => {
  if (!err) return defaultMessage;

  let rawMessage = "";

  if (typeof err === "string") {
    rawMessage = err;
  } else if (typeof err === "object") {
    const axiosErr = err as {
      response?: {
        data?: {
          error?: string;
          message?: string;
        };
      };
      data?: {
        error?: string;
        message?: string;
      };
      message?: string;
    };

    rawMessage =
      axiosErr.response?.data?.error ||
      axiosErr.response?.data?.message ||
      axiosErr.data?.error ||
      axiosErr.data?.message ||
      axiosErr.message ||
      "";
  }

  if (!rawMessage || !rawMessage.trim()) {
    return defaultMessage;
  }

  return humanizeTechnicalErrorMessage(rawMessage, defaultMessage);
};
