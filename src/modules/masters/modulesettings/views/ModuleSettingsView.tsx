'use client';

import React from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import {
  FaPlus,
  FaFolder,
  FaLayerGroup,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import { SystemGroupItem } from '../types';
import { renderIconElement } from '../components/IconPreview';
import { GroupFormModal } from '../components/GroupFormModal';
import { DeleteGroupModal } from '../components/DeleteGroupModal';
import { ModuleFormModal } from '../components/ModuleFormModal';
import { DeleteModuleModal } from '../components/DeleteModuleModal';
import { useModuleSettings, FlattenedModuleItem } from '../hooks/useModuleSettings';

export const ModuleSettingsView = () => {
  const {
    activeTab,
    setActiveTab,
    groups,
    isLoading,
    selectedGroupFilter,
    setSelectedGroupFilter,
    toastMessage,
    errorMessage,
    allModules,
    flattenedModules,
    enrichedGroups,
    isGroupModalOpen,
    setIsGroupModalOpen,
    groupToEdit,
    isDeleteGroupModalOpen,
    setIsDeleteGroupModalOpen,
    groupToDelete,
    isModuleModalOpen,
    setIsModuleModalOpen,
    moduleToEdit,
    isDeleteModuleModalOpen,
    setIsDeleteModuleModalOpen,
    moduleToDelete,
    isSubmitting,
    isDeleting,
    loadData,
    handleOpenCreateGroup,
    handleOpenEditGroup,
    handleOpenDeleteGroup,
    handleGroupSubmit,
    handleDeleteGroupConfirm,
    handleOpenCreateModule,
    handleOpenEditModule,
    handleOpenDeleteModule,
    handleModuleSubmit,
    handleDeleteModuleConfirm,
  } = useModuleSettings();

  // Columns for Modules DataTable
  const moduleColumns: ColumnDef<FlattenedModuleItem>[] = [
    {
      header: 'Nama Modul',
      cell: (item) => {
        return (
          <div className={`flex items-center gap-2.5 ${item.level > 1 ? 'pl-6' : ''}`}>
            {item.level > 1 && <span className="text-slate-600 font-mono text-sm">└─</span>}
            <div className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-sm">
              {item.icon ? (
                renderIconElement(item.icon, 'w-4 h-4 text-emerald-400')
              ) : (
                <span className="text-xs">📄</span>
              )}
            </div>
            <div>
              <div className="font-semibold text-white tracking-wide">{item.name}</div>
              <div className="text-[11px] text-slate-500 font-mono">ID: {item.id.slice(0, 8)}...</div>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Path URL',
      cell: (item) => (
        <code className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">
          {item.path}
        </code>
      ),
    },
    {
      header: 'Grup Navigasi',
      cell: (item) => (
        <StatusBadge status="neutral" label={item.group_name || 'Tanpa Grup'} dot={false} size="sm" />
      ),
    },
    {
      header: 'Parent / Level',
      cell: (item) => {
        if (item.level === 1) {
          return <span className="text-xs text-slate-400 font-medium">Root (Level 1)</span>;
        }
        return (
          <StatusBadge
            status="info"
            label={`↳ ${item.parent_name || 'Sub-modul'}`}
            dot={false}
            size="sm"
          />
        );
      },
    },
    {
      header: 'Status',
      cell: (item) => (
        <StatusBadge
          status={item.is_active ? 'success' : 'danger'}
          label={item.is_active ? 'Aktif' : 'Nonaktif'}
          size="sm"
        />
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => handleOpenEditModule(item)}
            title="Ubah modul"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleOpenDeleteModule(item)}
            title="Hapus modul"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  // Columns for Groups DataTable
  const groupColumns: ColumnDef<SystemGroupItem>[] = [
    {
      header: 'Ikon & Nama Grup',
      cell: (item) => {
        return (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-sm">
              {item.icon ? (
                renderIconElement(item.icon, 'w-4 h-4 text-emerald-400')
              ) : (
                <FaFolder className="w-4 h-4 text-slate-500" />
              )}
            </div>
            <div>
              <div className="font-bold text-white tracking-wide">{item.name}</div>
              <div className="text-[11px] text-slate-500 font-mono">Ikon: {item.icon}</div>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Jumlah Modul Terdaftar',
      cell: (item) => (
        <span className="text-xs font-semibold text-slate-300 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700/60">
          {item.module_count || 0} Modul
        </span>
      ),
    },
    {
      header: 'Status',
      cell: (item) => (
        <StatusBadge
          status={item.is_active ? 'success' : 'danger'}
          label={item.is_active ? 'Aktif' : 'Nonaktif'}
          size="sm"
        />
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => handleOpenEditGroup(item)}
            title="Ubah grup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleOpenDeleteGroup(item)}
            title="Hapus grup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-emerald-500 text-white font-medium text-sm shadow-xl shadow-emerald-500/20 flex items-center gap-2 animate-in slide-in-from-bottom-2 duration-200">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center justify-between">
          <span>{errorMessage}</span>
          <button
            onClick={() => loadData()}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Page Header */}
      <PageHeader
        title="Manajemen Modul & Navigasi"
        description="Atur hierarki menu aplikasi, konfigurasi path URL rute, dan ikon navigasi dinamis."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Pengaturan' },
          { label: 'Modul Sistem' },
        ]}
        actions={[
          {
            label: 'Tambah Grup',
            icon: <FaFolder className="w-3.5 h-3.5" />,
            onClick: handleOpenCreateGroup,
            variant: 'secondary',
          },
          {
            label: 'Tambah Modul Baru',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreateModule,
            variant: 'primary',
          },
        ]}
      />

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800/80 pb-px">
        <button
          type="button"
          onClick={() => setActiveTab('modules')}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'modules'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <FaLayerGroup className="w-4 h-4" />
          <span>Modul & Sub-Modul ({flattenedModules.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('groups')}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'groups'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <FaFolder className="w-4 h-4" />
          <span>Grup Navigasi ({groups.length})</span>
        </button>
      </div>

      {/* Tab 1 Content: Modules DataTable */}
      {activeTab === 'modules' && (
        <DataTable<FlattenedModuleItem>
          columns={moduleColumns}
          data={flattenedModules}
          isLoading={isLoading}
          searchPlaceholder="Cari nama modul atau path..."
          emptyTitle="Belum Ada Modul Terdaftar"
          emptyDescription="Mulai daftarkan modul sistem untuk mengaktifkan rute navigasi dan matriks otorisasi."
          actionSlot={
            <div className="flex items-center gap-3">
              <label className="text-xs text-slate-400 hidden sm:inline">Filter Grup:</label>
              <select
                value={selectedGroupFilter}
                onChange={(e) => setSelectedGroupFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-xs focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">Semua Grup Navigasi</option>
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          }
        />
      )}

      {/* Tab 2 Content: Groups DataTable */}
      {activeTab === 'groups' && (
        <DataTable<SystemGroupItem>
          columns={groupColumns}
          data={enrichedGroups}
          isLoading={isLoading}
          searchPlaceholder="Cari nama grup navigasi..."
          emptyTitle="Belum Ada Grup Navigasi"
          emptyDescription="Tambahkan grup navigasi untuk mengelompokkan modul-modul sistem pada menu Sidebar."
        />
      )}

      {/* Modals Container */}
      <GroupFormModal
        isOpen={isGroupModalOpen}
        onClose={() => setIsGroupModalOpen(false)}
        onSubmit={handleGroupSubmit}
        groupToEdit={groupToEdit}
        isLoading={isSubmitting}
      />

      <DeleteGroupModal
        isOpen={isDeleteGroupModalOpen}
        onClose={() => setIsDeleteGroupModalOpen(false)}
        onConfirm={handleDeleteGroupConfirm}
        group={groupToDelete}
        isLoading={isDeleting}
      />

      <ModuleFormModal
        isOpen={isModuleModalOpen}
        onClose={() => setIsModuleModalOpen(false)}
        onSubmit={handleModuleSubmit}
        moduleToEdit={moduleToEdit}
        groups={groups}
        allModules={allModules}
        isLoading={isSubmitting}
      />

      <DeleteModuleModal
        isOpen={isDeleteModuleModalOpen}
        onClose={() => setIsDeleteModuleModalOpen(false)}
        onConfirm={handleDeleteModuleConfirm}
        module={moduleToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
