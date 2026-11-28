import { useState, useEffect, useCallback } from 'react';
import { get } from '@/modules/core/api/axios';
import { extractErrorMessage } from '@/modules/core/utils';
import * as saleService from '../services/sale.service';
import {
  SaleItem,
  SaleKpi,
  SaleStatus,
  PaymentStatus,
  CreateSalePayload,
  UpdateSalePayload,
} from '../types';

export interface DropdownCustomer {
  id: string;
  name: string;
  phone?: string;
}

export interface DropdownSession {
  id: string;
  session_name: string;
  plant_name?: string;
  location_id?: string;
  status?: string;
  is_locked?: boolean;
  actual_yield_kg?: number | null;
  target_yield_kg?: number;
}

export interface DropdownLocation {
  id: string;
  name: string;
  is_active?: boolean;
}

const INITIAL_KPI: SaleKpi = {
  total_realized_revenue: 0,
  total_receivable_amount: 0,
  total_sold_kg: 0,
  total_shipping_subsidy: 0,
  order_pipeline_count: 0,
};

export const useSales = () => {
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [kpi, setKpi] = useState<SaleKpi>(INITIAL_KPI);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<SaleStatus | 'Semua'>('Semua');
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | 'Semua'>('Semua');
  const [sessionFilter, setSessionFilter] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSale, setEditingSale] = useState<SaleItem | null>(null);
  const [detailSale, setDetailSale] = useState<SaleItem | null>(null);
  const [deletingSale, setDeletingSale] = useState<SaleItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reference options
  const [customers, setCustomers] = useState<DropdownCustomer[]>([]);
  const [sessions, setSessions] = useState<DropdownSession[]>([]);
  const [locations, setLocations] = useState<DropdownLocation[]>([]);

  const fetchSales = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await saleService.getSales({
        status: statusFilter !== 'Semua' ? statusFilter : undefined,
        payment_status: paymentFilter !== 'Semua' ? paymentFilter : undefined,
        session_id: sessionFilter !== 'Semua' ? sessionFilter : undefined,
        search: searchQuery.trim() || undefined,
      });
      setSales(res.items || []);
      setKpi(res.kpi || INITIAL_KPI);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat data penjualan';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, paymentFilter, sessionFilter, searchQuery]);

  // Main data fetch with isMounted guard
  useEffect(() => {
    let isMounted = true;
    saleService
      .getSales({
        status: statusFilter !== 'Semua' ? statusFilter : undefined,
        payment_status: paymentFilter !== 'Semua' ? paymentFilter : undefined,
        session_id: sessionFilter !== 'Semua' ? sessionFilter : undefined,
        search: searchQuery.trim() || undefined,
      })
      .then((res) => {
        if (!isMounted) return;
        setSales(res.items || []);
        setKpi(res.kpi || INITIAL_KPI);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal memuat data penjualan';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [statusFilter, paymentFilter, sessionFilter, searchQuery]);

  // Dropdown reference loader with Promise.allSettled
  useEffect(() => {
    let isMounted = true;
    Promise.allSettled([
      get<{ data: DropdownCustomer[] }>('/api/v1/masters/customers'),
      get<{ data: { items?: DropdownSession[] } | DropdownSession[] }>('/api/v1/production/sessions'),
      get<{ data: DropdownLocation[] }>('/api/v1/masters/locations?is_active=true'),
    ]).then(([custRes, sessRes, locRes]) => {
      if (!isMounted) return;

      if (custRes.status === 'fulfilled') {
        const val = custRes.value.data;
        setCustomers(Array.isArray(val) ? val : []);
      }
      if (sessRes.status === 'fulfilled') {
        const val = sessRes.value.data;
        const sList = Array.isArray(val) ? val : val.items || [];
        setSessions(sList);
      }
      if (locRes.status === 'fulfilled') {
        const val = locRes.value.data;
        setLocations(Array.isArray(val) ? val.filter((l) => l.is_active !== false) : []);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenCreate = () => {
    setEditingSale(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (sale: SaleItem) => {
    setEditingSale(sale);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingSale(null);
  };

  const handleSaveSale = async (payload: CreateSalePayload | UpdateSalePayload) => {
    setIsSubmitting(true);
    try {
      if (editingSale) {
        await saleService.updateSale(editingSale.id, payload);
      } else {
        await saleService.createSale(payload);
      }
      handleCloseForm();
      await fetchSales();
    } catch (err: unknown) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildUpdatePayloadFromSale = (
    sale: SaleItem,
    overrides: Partial<Pick<UpdateSalePayload, 'status' | 'payment_status'>>
  ): UpdateSalePayload => {
    const targetStatus = overrides.status ?? sale.status;
    let targetQuantity = sale.quantity;
    if (targetStatus === 'Realized' && (!targetQuantity || targetQuantity <= 0)) {
      targetQuantity = sale.requested_quantity > 0 ? sale.requested_quantity : 1;
    }

    return {
      sale_date: sale.sale_date ? sale.sale_date.split('T')[0] : new Date().toISOString().split('T')[0],
      session_id: sale.session_id,
      location_id: sale.location_id && sale.location_id.trim() ? sale.location_id.trim() : undefined,
      customer_id: sale.customer_id && sale.customer_id.trim() ? sale.customer_id.trim() : undefined,
      customer_name: sale.customer_name?.trim() ? sale.customer_name.trim() : undefined,
      sales_channel: sale.sales_channel || 'Direct',
      unit: (sale.unit || 'KG').trim().toUpperCase(),
      requested_quantity: sale.requested_quantity > 0 ? sale.requested_quantity : targetQuantity,
      quantity: targetQuantity,
      price_per_unit: sale.price_per_unit || 0,
      discount: sale.discount || 0,
      shipping_cost: sale.shipping_cost || 0,
      shipping_borne_by: sale.shipping_borne_by || 'Penjual',
      status: targetStatus,
      payment_status: overrides.payment_status ?? sale.payment_status,
      notes: sale.notes?.trim() ? sale.notes.trim() : undefined,
    };
  };

  const handleMarkAsRealized = async (sale: SaleItem) => {
    try {
      await saleService.updateSale(
        sale.id,
        buildUpdatePayloadFromSale(sale, { status: 'Realized' })
      );
      await fetchSales();
    } catch (err: unknown) {
      const msg = extractErrorMessage(err, 'Gagal memperbarui status transaksi');
      setError(msg);
    }
  };

  const handleMarkAsPaid = async (sale: SaleItem) => {
    try {
      await saleService.updateSale(
        sale.id,
        buildUpdatePayloadFromSale(sale, { payment_status: 'Lunas' })
      );
      await fetchSales();
    } catch (err: unknown) {
      const msg = extractErrorMessage(err, 'Gagal memperbarui status pembayaran');
      setError(msg);
    }
  };

  const handleDeleteSale = async () => {
    if (!deletingSale) return;
    setIsSubmitting(true);
    try {
      await saleService.deleteSale(deletingSale.id);
      setDeletingSale(null);
      await fetchSales();
    } catch (err: unknown) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetFilters = () => {
    setStatusFilter('Semua');
    setPaymentFilter('Semua');
    setSessionFilter('Semua');
    setSearchQuery('');
  };

  return {
    sales,
    kpi,
    isLoading,
    error,
    statusFilter,
    setStatusFilter,
    paymentFilter,
    setPaymentFilter,
    sessionFilter,
    setSessionFilter,
    searchQuery,
    setSearchQuery,
    handleResetFilters,
    customers,
    sessions,
    locations,
    isFormOpen,
    editingSale,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveSale,
    detailSale,
    setDetailSale,
    deletingSale,
    setDeletingSale,
    handleDeleteSale,
    handleMarkAsRealized,
    handleMarkAsPaid,
    isSubmitting,
    refetch: fetchSales,
  };
};
