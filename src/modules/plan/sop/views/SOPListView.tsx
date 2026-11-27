'use client';

import React from 'react';
import {
  FaBookOpen,
  FaCheckCircle,
  FaArchive,
  FaListOl,
  FaPlus,
  FaSearch,
  FaThLarge,
  FaTable,
  FaEye,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { useSOPs } from '../hooks/useSOPs';
import { SOPCard } from '../components/SOPCard';
import { SOPDetailModal } from '../components/SOPDetailModal';
import { SOPFormModal } from '../components/SOPFormModal';
import { SOPDeleteModal } from '../components/SOPDeleteModal';
import { SopItem, SopCategory, SopStatus, SOP_CATEGORIES, SOP_STATUSES } from '../types';

export function SOPListView() {
  const {
    sops,
    kpi,
    isLoading,
    error,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isFormOpen,
    editingSop,
    detailSop,
    setDetailSop,
    deletingSop,
    setDeletingSop,
    isSubmitting,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveSop,
    handleConfirmDelete,
  } = useSOPs();

  const columns: ColumnDef<SopItem>[] = [
    {
      header: 'Judul SOP & Kategori',
      cell: (item: SopItem) => (
        <div className="flex flex-col gap-1 min-w-[200px]">
          <span className="font-semibold text-white">{item.title}</span>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {item.category}
            </span>
            <span
              translate="no"
              className="notranslate text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
            >
              v{item.version}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: 'Langkah',
      cell: (item: SopItem) => (
        <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
          <FaListOl className="text-slate-500 w-3.5 h-3.5" />
          <span>{item.step_count} Langkah</span>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (item: SopItem) => {
        const badgeStyle =
          item.status === 'Published'
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : item.status === 'Draft'
            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            : 'bg-slate-700/40 text-slate-400 border-slate-600/30';
        return (
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyle}`}>
            {item.status}
          </span>
        );
      },
    },
    {
      header: 'Penulis',
      cell: (item: SopItem) => (
        <span translate="no" className="notranslate text-xs text-slate-400 font-medium">
          {item.created_by}
        </span>
      ),
    },
    {
      header: 'Aksi',
      cell: (item: SopItem) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDetailSop(item)}
            className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-colors cursor-pointer"
            title="Baca Checklist"
          >
            <FaEye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenEdit(item)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Edit SOP"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeletingSop(item)}
            className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Hapus SOP"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Standard Operating Procedures (SOP)"
        description="Repositori standar kerja dan panduan operasional budidaya kebun berstruktur versi"
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Plan', href: '/plan/sop' },
          { label: 'SOP' },
        ]}
        actions={[
          {
            label: 'Buat SOP Baru',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Dokumen SOP"
          value={`${kpi.total_sops} Dokumen`}
          icon={<FaBookOpen className="w-5 h-5 text-emerald-400" />}
          subtext="Standar kerja terdaftar"
          loading={isLoading}
        />
        <StatCard
          title="SOP Published / Aktif"
          value={`${kpi.published_sops} Dokumen`}
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          subtext="Siap digunakan tim lapangan"
          loading={isLoading}
        />
        <StatCard
          title="Draft / Archived"
          value={`${kpi.draft_sops + kpi.archived_sops} Dokumen`}
          icon={<FaArchive className="w-5 h-5 text-amber-400" />}
          subtext={`${kpi.draft_sops} draft, ${kpi.archived_sops} arsip`}
          loading={isLoading}
        />
        <StatCard
          title="Total Langkah Kerja"
          value={`${kpi.total_steps} Langkah`}
          icon={<FaListOl className="w-5 h-5 text-blue-400" />}
          subtext={
            kpi.total_sops > 0
              ? `Rerata ${(kpi.total_steps / kpi.total_sops).toFixed(1)} langkah / SOP`
              : 'Belum ada langkah'
          }
          loading={isLoading}
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between shadow-xs">
        <div className="flex-1 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari SOP berdasarkan judul atau kata kunci..."
              className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as SopCategory | 'Semua')}
            className="bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
          >
            <option value="Semua">Semua Kategori</option>
            {SOP_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as SopStatus | 'Semua')}
            className="bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
          >
            <option value="Semua">Semua Status</option>
            {SOP_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-[#0F1626] border border-slate-800 p-1 rounded-xl self-end sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-emerald-600 text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Tampilan Grid Kartu"
          >
            <FaThLarge className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-emerald-600 text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Tampilan Tabel Data"
          >
            <FaTable className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tabel</span>
          </button>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs sm:text-sm">
          {error}
        </div>
      )}

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 h-56 animate-pulse"
            />
          ))}
        </div>
      ) : sops.length === 0 ? (
        <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800/60 border border-slate-700 mx-auto flex items-center justify-center text-slate-500 mb-4">
            <FaBookOpen className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-white mb-1">Belum Ada Dokumen SOP</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-5">
            Mulai susun pedoman operasional kebun dengan menekan tombol buat SOP baru.
          </p>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>Buat SOP Pertama</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sops.map((sop) => (
            <SOPCard
              key={sop.id}
              sop={sop}
              onViewDetail={(item) => setDetailSop(item)}
              onEdit={(item) => handleOpenEdit(item)}
              onDelete={(item) => setDeletingSop(item)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#141A28] border border-slate-800 rounded-2xl overflow-hidden shadow-xs">
          <DataTable data={sops} columns={columns} />
        </div>
      )}

      {/* Modals */}
      <SOPDetailModal
        key={detailSop?.id ?? 'closed'}
        sop={detailSop}
        onClose={() => setDetailSop(null)}
      />

      <SOPFormModal
        isOpen={isFormOpen}
        initialData={editingSop}
        onClose={handleCloseForm}
        onSave={handleSaveSop}
      />

      <SOPDeleteModal
        isOpen={!!deletingSop}
        sop={deletingSop}
        onClose={() => setDeletingSop(null)}
        onConfirm={handleConfirmDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
