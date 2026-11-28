import React, { useState } from 'react';
import { FaTimes, FaSave, FaFileInvoiceDollar, FaExclamationTriangle } from 'react-icons/fa';
import {
  DropdownCustomer,
  DropdownSession,
  DropdownLocation,
} from '../hooks/useSales';
import {
  SaleItem,
  SaleStatus,
  PaymentStatus,
  ShippingBorneBy,
  CreateSalePayload,
  UpdateSalePayload,
  SALE_STATUSES,
  PAYMENT_STATUSES,
  SHIPPING_BORNE_BY_OPTIONS,
  SALES_CHANNELS,
} from '../types';

interface SaleFormModalProps {
  isOpen: boolean;
  editingSale: SaleItem | null;
  customers: DropdownCustomer[];
  sessions: DropdownSession[];
  locations: DropdownLocation[];
  onClose: () => void;
  onSave: (payload: CreateSalePayload | UpdateSalePayload) => Promise<void>;
  isSubmitting: boolean;
}

type SaleFormContentProps = Omit<SaleFormModalProps, 'isOpen'>;

const SaleFormContent: React.FC<SaleFormContentProps> = ({
  editingSale,
  customers,
  sessions,
  locations,
  onClose,
  onSave,
  isSubmitting,
}) => {
  const [saleDate, setSaleDate] = useState<string>(
    editingSale ? editingSale.sale_date.split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [sessionId, setSessionId] = useState<string>(editingSale?.session_id || '');
  const [locationId, setLocationId] = useState<string>(editingSale?.location_id || '');
  const [customerId, setCustomerId] = useState<string>(editingSale?.customer_id || '');
  const [customerName, setCustomerName] = useState<string>(editingSale?.customer_name || '');
  const [salesChannel, setSalesChannel] = useState<string>(
    editingSale?.sales_channel || 'B2B / Restoran'
  );
  const [unit, setUnit] = useState<string>(editingSale?.unit || 'Kg');
  const [requestedQuantity, setRequestedQuantity] = useState<number | ''>(
    editingSale?.requested_quantity ?? ''
  );
  const [quantity, setQuantity] = useState<number | ''>(editingSale?.quantity ?? '');
  const [pricePerUnit, setPricePerUnit] = useState<number | ''>(
    editingSale !== undefined && editingSale !== null ? editingSale.price_per_unit : ''
  );
  const [discount, setDiscount] = useState<number | ''>(
    editingSale !== undefined && editingSale !== null ? editingSale.discount : ''
  );
  const [shippingCost, setShippingCost] = useState<number | ''>(
    editingSale !== undefined && editingSale !== null ? editingSale.shipping_cost : ''
  );
  const [shippingBorneBy, setShippingBorneBy] = useState<ShippingBorneBy>(
    editingSale?.shipping_borne_by || 'Penjual'
  );
  const [status, setStatus] = useState<SaleStatus>(editingSale?.status || 'Realized');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(
    editingSale?.payment_status || 'Lunas'
  );
  const [notes, setNotes] = useState<string>(editingSale?.notes || '');
  const [formError, setFormError] = useState<string | null>(null);

  const handleCustomerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCustomerId(val);
    const found = customers.find((c) => c.id === val);
    if (found) {
      setCustomerName(found.name);
    } else {
      setCustomerName('');
    }
  };

  const handleSessionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSessionId(val);
    const found = sessions.find((s) => s.id === val);
    if (found && found.location_id) {
      setLocationId(found.location_id);
    }
  };

  const handleStatusChange = (newStatus: SaleStatus) => {
    setStatus(newStatus);
    if (newStatus === 'Realized') {
      if (quantity === '' || quantity === 0) {
        if (typeof requestedQuantity === 'number' && requestedQuantity > 0) {
          setQuantity(requestedQuantity);
        }
      }
    }
  };

  // Calculations: saat status === 'Order' dan quantity === 0/kosong, hitung estimasi omzet dari requestedQuantity
  const numQty = typeof quantity === 'number' ? quantity : 0;
  const numReqQty = typeof requestedQuantity === 'number' ? requestedQuantity : 0;
  const numPrice = typeof pricePerUnit === 'number' ? pricePerUnit : 0;
  const numDiscount = typeof discount === 'number' ? discount : 0;
  const numShipping = typeof shippingCost === 'number' ? shippingCost : 0;

  const isOrderEstimating = status === 'Order' && numQty === 0;
  const calculationQty = isOrderEstimating ? numReqQty : numQty;

  const selectedSession = sessions.find((s) => s.id === sessionId);
  const isPartialHarvestWarning =
    status === 'Realized' &&
    selectedSession &&
    (selectedSession.status === 'Active' || !selectedSession.status) &&
    (selectedSession.actual_yield_kg ?? 0) === 0;

  const isExcessQuantityWarning =
    status === 'Realized' &&
    selectedSession &&
    (selectedSession.actual_yield_kg ?? 0) > 0 &&
    numQty > (selectedSession.actual_yield_kg ?? 0);

  const grossRevenue = calculationQty * numPrice;
  const totalRevenue = Math.max(0, grossRevenue - numDiscount);
  const sellerShippingSubsidy = shippingBorneBy === 'Penjual' ? numShipping : 0;
  const netProceeds = Math.max(0, totalRevenue - sellerShippingSubsidy);
  const fulfillmentRate =
    numReqQty > 0
      ? Math.min(100, Math.round((numQty / numReqQty) * 10000) / 100)
      : 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!sessionId) {
      setFormError('Sesi tanam sumber hasil panen wajib dipilih.');
      return;
    }

    if (status === 'Order') {
      if (typeof requestedQuantity !== 'number' || requestedQuantity <= 0) {
        setFormError('Kuantitas diminta (pesanan) harus lebih dari 0 saat status Order.');
        return;
      }
    } else {
      if (typeof quantity !== 'number' || quantity <= 0) {
        setFormError('Kuantitas panen yang dikirim (realized) harus lebih dari 0.');
        return;
      }
    }

    if (typeof pricePerUnit !== 'number' || pricePerUnit < 0) {
      setFormError('Harga satuan panen wajib diisi dan tidak boleh negatif.');
      return;
    }

    if (numDiscount > grossRevenue) {
      setFormError('Diskon penjualan tidak boleh melebihi omzet kotor.');
      return;
    }

    const payload: CreateSalePayload = {
      sale_date: saleDate,
      session_id: sessionId,
      location_id: locationId || undefined,
      customer_id: customerId || undefined,
      customer_name: customerName.trim() || undefined,
      sales_channel: salesChannel,
      unit: unit.trim().toUpperCase() || 'KG',
      requested_quantity: numReqQty || numQty || 0,
      quantity: numQty,
      price_per_unit: pricePerUnit,
      discount: numDiscount,
      shipping_cost: numShipping,
      shipping_borne_by: shippingBorneBy,
      status,
      payment_status: paymentStatus,
      notes: notes.trim() || undefined,
    };

    try {
      await onSave(payload);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan transaksi penjualan';
      setFormError(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaFileInvoiceDollar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {editingSale ? 'Edit Transaksi Penjualan Panen' : 'Catat Penjualan Hasil Panen'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Monitoring invoice hasil panen, pemenuhan kuantitas, dan subsidi ongkos kirim
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {formError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          {/* Section 1: Informasi Transaksi */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              1. Informasi Penjualan & Pelanggan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sale-date" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Tanggal Penjualan *:
                </label>
                <input
                  id="sale-date"
                  name="saleDate"
                  type="date"
                  required
                  value={saleDate}
                  onChange={(e) => setSaleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="sale-session" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Sesi Tanam Sumber Panen *:
                </label>
                <select
                  id="sale-session"
                  name="sessionId"
                  required
                  value={sessionId}
                  onChange={handleSessionChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Pilih Sesi Tanam --</option>
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id} disabled={s.is_locked}>
                      {s.session_name} {s.plant_name ? `(${s.plant_name})` : ''} {s.is_locked ? '(Terkunci)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sale-customer" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Pelanggan (Customer):
                </label>
                <select
                  id="sale-customer"
                  name="customerId"
                  value={customerId}
                  onChange={handleCustomerChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Pelanggan Umum / Direct --</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.phone ? `(${c.phone})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sale-channel" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Kanal Penjualan (Sales Channel) *:
                </label>
                <select
                  id="sale-channel"
                  name="salesChannel"
                  value={salesChannel}
                  onChange={(e) => setSalesChannel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  {SALES_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sale-location" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Lokasi Kebun (Gudang Asal):
                </label>
                <select
                  id="sale-location"
                  name="locationId"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Otomatis Mengikuti Sesi --</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {!customerId && (
              <div>
                <label htmlFor="sale-customer-name" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Pelanggan Manual:
                </label>
                <input
                  id="sale-customer-name"
                  name="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Restoran Healthy Bowl & Salads"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            )}
          </div>

          {/* Section 2: Kuantitas & Harga Panen */}
          <div className="space-y-3 pt-3 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              2. Kuantitas & Harga Jual Panen
            </h4>

            {isPartialHarvestWarning && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5">
                <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                <div className="leading-relaxed">
                  <strong className="font-semibold block mb-0.5">Peringatan Siklus Panen (Partial Harvest):</strong>
                  Sesi tanam <strong>&quot;{selectedSession?.session_name}&quot;</strong> masih berstatus <strong>Aktif</strong> dan belum memiliki catatan panen akhir (0 Kg). Penjualan Realized ini akan dicatat sebagai panen parsial (early/partial harvest).
                </div>
              </div>
            )}

            {isExcessQuantityWarning && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5">
                <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                <div className="leading-relaxed">
                  <strong className="font-semibold block mb-0.5">Perhatian Kuantitas Panen:</strong>
                  Volume penjualan yang dikirim ({numQty} Kg) melebihi total hasil panen akhir yang tercatat pada sesi ini ({selectedSession?.actual_yield_kg} Kg).
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div>
                <label htmlFor="sale-requested-qty" className="block text-[11px] font-medium text-slate-400 mb-1">
                  {status === 'Order' ? 'Qty Diminta (Req) *:' : 'Qty Diminta (Req):'}
                </label>
                <input
                  id="sale-requested-qty"
                  name="requestedQuantity"
                  type="number"
                  step="any"
                  min="0.01"
                  required={status === 'Order'}
                  value={requestedQuantity}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRequestedQuantity(val === '' ? '' : parseFloat(val) || 0);
                  }}
                  placeholder="50"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label htmlFor="sale-realized-qty" className="block text-[11px] font-medium text-slate-400 mb-1">
                  {status === 'Realized' ? 'Qty Dikirim (Realized) *:' : 'Qty Dikirim (Realized):'}
                </label>
                <input
                  id="sale-realized-qty"
                  name="quantity"
                  type="number"
                  step="any"
                  min="0"
                  required={status === 'Realized'}
                  value={quantity}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuantity(val === '' ? '' : parseFloat(val) || 0);
                  }}
                  placeholder={status === 'Order' ? '0 (Belum dikirim)' : 'Contoh: 48'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label htmlFor="sale-unit" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Satuan *:
                </label>
                <input
                  id="sale-unit"
                  name="unit"
                  type="text"
                  required
                  translate="no"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value.toUpperCase())}
                  placeholder="KG"
                  className="notranslate w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono uppercase"
                />
              </div>

              <div>
                <label htmlFor="sale-price-unit" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Harga Satuan (Rp) *:
                </label>
                <input
                  id="sale-price-unit"
                  name="pricePerUnit"
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={pricePerUnit}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPricePerUnit(val === '' ? '' : Math.max(0, parseFloat(val) || 0));
                  }}
                  placeholder="35000"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>
            </div>

            {/* Fulfillment Indicator Card */}
            <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">
                Pemenuhan Pesanan:{' '}
                <strong translate="no" className="notranslate text-white font-mono">
                  {numQty} dari {numReqQty || numQty} {unit}
                </strong>
              </span>
              <span
                translate="no"
                className={`notranslate font-mono font-bold px-2.5 py-0.5 rounded-lg border ${
                  status === 'Order' && numQty === 0
                    ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                    : fulfillmentRate >= 90
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : fulfillmentRate >= 70
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {status === 'Order' && numQty === 0
                  ? '⏳ Menunggu Realisasi'
                  : `${fulfillmentRate}% Fulfillment`}
              </span>
            </div>
          </div>

          {/* Section 3: Diskon, Ongkir & Subsidi */}
          <div className="space-y-3 pt-3 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              3. Diskon, Ongkos Kirim, & Subsidi Penjual
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="sale-discount" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Potongan Diskon (Rp):
                </label>
                <input
                  id="sale-discount"
                  name="discount"
                  type="number"
                  min="0"
                  step="any"
                  value={discount}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDiscount(val === '' ? '' : Math.max(0, parseFloat(val) || 0));
                  }}
                  placeholder="Rp 0"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label htmlFor="sale-shipping-cost" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nilai Ongkos Kirim (Rp):
                </label>
                <input
                  id="sale-shipping-cost"
                  name="shippingCost"
                  type="number"
                  min="0"
                  step="any"
                  value={shippingCost}
                  onChange={(e) => {
                    const val = e.target.value;
                    setShippingCost(val === '' ? '' : Math.max(0, parseFloat(val) || 0));
                  }}
                  placeholder="Rp 0"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Ongkir Ditanggung Oleh *:
                </label>
                <div className="flex items-center gap-2 pt-0.5">
                  {SHIPPING_BORNE_BY_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setShippingBorneBy(opt)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        shippingBorneBy === opt
                          ? opt === 'Penjual'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-[#080D1A] text-slate-400 border border-slate-800'
                      }`}
                    >
                      {opt === 'Penjual' ? 'Penjual (Subsidi)' : 'Pembeli'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Status & Payment Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label htmlFor="sale-status" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Status Transaksi *:
                </label>
                <select
                  id="sale-status"
                  name="status"
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value as SaleStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  {SALE_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st === 'Realized' ? 'Realized (Barang Telah Dikirim)' : 'Order (Pesanan Masuk)'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sale-payment-status" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Status Pembayaran *:
                </label>
                <select
                  id="sale-payment-status"
                  name="paymentStatus"
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  {PAYMENT_STATUSES.map((ps) => (
                    <option key={ps} value={ps}>
                      {ps === 'Lunas' ? 'Lunas (Pembayaran Diterima)' : 'Piutang (Belum Dibayar)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Financial Calculation Preview */}
            <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="font-sans font-semibold text-emerald-400 block text-[11px]">
                  💵 Kalkulasi Pendapatan & Penerimaan Bersih Kas
                </span>
                {isOrderEstimating && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-sans font-medium bg-blue-500/10 text-blue-300 border border-blue-500/30">
                    Estimasi Omzet Pesanan
                  </span>
                )}
              </div>
              <div className="space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span className="font-sans text-slate-400">
                    {isOrderEstimating ? 'Estimasi Omzet Kotor:' : 'Omzet Kotor:'}
                  </span>
                  <span translate="no" className="notranslate">
                    Rp {grossRevenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {numDiscount > 0 && (
                  <div className="flex justify-between text-rose-400">
                    <span className="font-sans">Diskon:</span>
                    <span translate="no" className="notranslate">
                      -Rp {numDiscount.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-800/80 pt-1 text-slate-200">
                  <span className="font-sans">
                    {isOrderEstimating ? 'Estimasi Total Omzet Pesanan:' : 'Total Omzet Penjualan:'}
                  </span>
                  <span translate="no" className="notranslate">
                    Rp {totalRevenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {sellerShippingSubsidy > 0 && (
                  <div className="flex justify-between text-rose-400">
                    <span className="font-sans">Subsidi Ongkir (Beban Penjual):</span>
                    <span translate="no" className="notranslate">
                      -Rp {sellerShippingSubsidy.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-emerald-500/30 pt-1.5 font-bold text-emerald-400 text-sm">
                  <span className="font-sans">
                    {isOrderEstimating ? 'Estimasi Penerimaan Kas Bersih:' : 'Penerimaan Kas Bersih (Net Proceeds):'}
                  </span>
                  <span translate="no" className="notranslate">
                    Rp {netProceeds.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Catatan */}
            <div>
              <label htmlFor="sale-notes" className="block text-[11px] font-medium text-slate-400 mb-1">
                Catatan / Keterangan Penjualan:
              </label>
              <textarea
                id="sale-notes"
                name="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Catatan penimbangan, no resi kirim, keterangan pembayaran dsb."
                rows={2}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
            >
              <FaSave className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Menyimpan...' : editingSale ? 'Perbarui Data Penjualan' : 'Simpan Data Penjualan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const SaleFormModal: React.FC<SaleFormModalProps> = (props) => {
  if (!props.isOpen) return null;
  return <SaleFormContent key={props.editingSale?.id ?? 'create-sale-form'} {...props} />;
};
