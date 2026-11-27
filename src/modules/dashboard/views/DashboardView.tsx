'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LuSprout, LuMapPin, LuActivity, LuBoxes } from 'react-icons/lu';
import { FaPlus, FaFilter, FaFileExport, FaExclamationTriangle, FaChevronRight } from 'react-icons/fa';
import { PageHeader, StatCard, DataTable, StatusBadge, ColumnDef } from '@/modules/core/components/ui';
import { getSessions } from '@/modules/production/sessions/services/session.service';
import { getUnreportedToday } from '@/modules/production/daily-readings/services/daily-reading.service';
import { getLocations } from '@/modules/masters/locations/services/location.service';
import { getInventorySummary } from '@/modules/production/inventory/services/inventory.service';
import { SessionItem } from '@/modules/production/sessions/types';
import { UnreportedSessionItem } from '@/modules/production/daily-readings/types';
import { LocationItem } from '@/modules/masters/locations/types';
import { InventorySummaryResponse } from '@/modules/production/inventory/types';
import { formatDecimal } from '@/modules/core/utils';

export default function DashboardView() {
  const router = useRouter();
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [unreportedSessions, setUnreportedSessions] = useState<UnreportedSessionItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [inventorySummary, setInventorySummary] = useState<InventorySummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchDashboardData = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const [sessionsRes, unreportedRes, locationsRes, inventoryRes] = await Promise.allSettled([
          getSessions({ status: 'Active' }),
          getUnreportedToday(),
          getLocations({ is_active: true }),
          getInventorySummary(),
        ]);

        if (!isMounted) return;

        if (sessionsRes.status === 'fulfilled') {
          setSessions(sessionsRes.value.items || []);
        }
        if (unreportedRes.status === 'fulfilled') {
          setUnreportedSessions(unreportedRes.value || []);
        }
        if (locationsRes.status === 'fulfilled') {
          setLocations(locationsRes.value || []);
        }
        if (inventoryRes.status === 'fulfilled') {
          setInventorySummary(inventoryRes.value);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setErrorMessage(err instanceof Error ? err.message : 'Gagal memuat data dashboard');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDashboardData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Aggregated calculations
  const totalPlants = sessions.reduce((sum, s) => sum + (Number(s.total_holes) || 0), 0);
  const totalValuation = inventorySummary?.kpi?.total_valuation_rp || 0;

  // Table Columns
  const columns: ColumnDef<SessionItem>[] = [
    {
      header: 'KODE / SESI',
      cell: (item) => (
        <div>
          <span className="font-mono text-emerald-400 font-bold text-xs block">
            {item.id.slice(0, 8).toUpperCase()}
          </span>
          <span className="text-white text-xs font-semibold block">{item.session_name}</span>
        </div>
      ),
    },
    {
      header: 'NAMA TANAMAN',
      cell: (item) => (
        <div>
          <p className="font-semibold text-white text-xs">{item.plant_name}</p>
          <p className="text-[11px] text-slate-400">{item.plant_variety}</p>
        </div>
      ),
    },
    {
      header: 'LOKASI LAHAN',
      cell: (item) => (
        <div>
          <p className="text-slate-300 text-xs font-medium">{item.location_name}</p>
          {item.installation_name && (
            <p className="text-[11px] text-slate-500">{item.installation_name}</p>
          )}
        </div>
      ),
    },
    {
      header: 'TGL MULAI',
      cell: (item) => {
        const d = item.start_date ? new Date(item.start_date) : null;
        return (
          <span className="text-slate-400 text-xs font-medium">
            {d
              ? d.toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
              : '-'}
          </span>
        );
      },
    },
    {
      header: 'POPULASI',
      cell: (item) => (
        <span className="font-medium text-slate-200 text-xs font-mono">
          {formatDecimal(item.total_holes)} bibit
        </span>
      ),
    },
    {
      header: 'FASE / STATUS',
      cell: (item) => {
        const phase = item.growth_info?.phase || item.status;
        const isOptimal = item.status === 'Active';
        return (
          <StatusBadge
            status={isOptimal ? 'success' : 'info'}
            label={phase}
          />
        );
      },
    },
    {
      header: 'AKSI',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/production/daily-readings/${item.id}`}
            className="px-2.5 py-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1"
          >
            <span>Detail</span>
            <FaChevronRight className="w-2.5 h-2.5" />
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      {/* 1. Page Header */}
      <PageHeader
        title="Ringkasan Operasional Kebun"
        description="Pantau parameter vital lahan, populasi tanaman, dan sesi aktif secara terintegrasi."
        actions={[
          {
            label: 'Tambah Sesi Tanam',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: () => router.push('/production/sessions'),
            variant: 'primary',
          },
        ]}
      />

      {/* Alert Banner for Unreported Sessions */}
      {unreportedSessions.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-between gap-3 text-xs sm:text-sm animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-400">
              <FaExclamationTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-amber-200">
                Peringatan Input Telemetri Harian
              </p>
              <p className="text-amber-300/80 text-xs">
                Ada {unreportedSessions.length} sesi tanam aktif yang belum mencatat pembacaan sensor hari ini.
              </p>
            </div>
          </div>
          <Link
            href="/production/daily-readings"
            className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-semibold text-xs transition-colors flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
          >
            <span>Input Sekarang</span>
            <FaChevronRight className="w-2.5 h-2.5" />
          </Link>
        </div>
      )}

      {/* Error state */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
          {errorMessage}
        </div>
      )}

      {/* 2. Metrics Grid (4 StatCards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="TOTAL TANAMAN"
          value={isLoading ? '...' : `${formatDecimal(totalPlants)}`}
          subtext="Populasi bibit pada sesi aktif"
          icon={<LuSprout className="w-5 h-5" />}
          status="optimal"
          loading={isLoading}
        />
        <StatCard
          title="LAHAN AKTIF"
          value={isLoading ? '...' : `${locations.length} Lokasi`}
          subtext="Area greenhouse / outdoor operasional"
          icon={<LuMapPin className="w-5 h-5" />}
          status="optimal"
          loading={isLoading}
        />
        <StatCard
          title="SESI AKTIF"
          value={isLoading ? '...' : `${sessions.length} Sesi`}
          icon={<LuActivity className="w-5 h-5" />}
          subtext={
            unreportedSessions.length > 0
              ? `${unreportedSessions.length} sesi belum lapor hari ini`
              : 'Semua sesi terpantau optimal'
          }
          status={unreportedSessions.length > 0 ? 'warning' : 'optimal'}
          loading={isLoading}
        />
        <StatCard
          title="VALUASI GUDANG"
          value={isLoading ? '...' : `Rp ${formatDecimal(totalValuation)}`}
          icon={<LuBoxes className="w-5 h-5" />}
          subtext={`${inventorySummary?.kpi?.total_sku || 0} SKU tercatat di buku besar`}
          status="optimal"
          loading={isLoading}
        />
      </div>

      {/* 3. Data Table Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white tracking-wide">
            Daftar Sesi Tanam Aktif
          </h2>
          <span className="text-xs text-slate-400">
            Terakhir diperbarui: Hari ini
          </span>
        </div>

        <DataTable<SessionItem>
          columns={columns}
          data={sessions}
          isLoading={isLoading}
          searchable={true}
          searchPlaceholder="Cari sesi tanam, lokasi, atau varietas..."
          pageSize={5}
          emptyTitle="Belum Ada Sesi Tanam Aktif"
          emptyDescription="Mulai pencatatan musim tanam baru di kebun dengan menekan tombol Tambah Sesi Tanam."
          actionSlot={
            <div className="flex items-center gap-2">
              <Link
                href="/production/sessions"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-[#080D1A] border border-slate-800 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                <FaFilter className="w-3 h-3 text-slate-400" />
                <span>Kelola Sesi</span>
              </Link>
              <Link
                href="/production/daily-readings"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-[#080D1A] border border-slate-800 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                <FaFileExport className="w-3 h-3 text-slate-400" />
                <span>Monitoring Harian</span>
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
