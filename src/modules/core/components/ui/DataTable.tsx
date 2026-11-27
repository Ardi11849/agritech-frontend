'use client';

import React, { useState, useMemo } from 'react';
import { FaSearch, FaInbox, FaChevronLeft, FaChevronRight, FaRedo } from 'react-icons/fa';

export interface ColumnDef<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (item: T, index: number) => React.ReactNode;
  className?: string;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  pageSize?: number;
  onSearch?: (query: string) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowClick?: (item: T) => void;
  actionSlot?: React.ReactNode;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  isLoading = false,
  searchable = true,
  searchPlaceholder = 'Cari data...',
  pageSize = 10,
  onSearch,
  emptyTitle = 'Belum ada data tersedia',
  emptyDescription = 'Mulai pencatatan dengan menambahkan data pertama ke sistem.',
  onRowClick,
  actionSlot,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setCurrentPage(1);
    if (onSearch) {
      onSearch(query);
    }
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
    if (onSearch) {
      onSearch('');
    }
  };

  // Client-side search filtering
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const lower = searchQuery.toLowerCase();
    return data.filter((item) =>
      Object.values(item).some((val) => {
        if (val === null || val === undefined) return false;
        return String(val).toLowerCase().includes(lower);
      })
    );
  }, [data, searchQuery]);

  // PRD Section 3.2 Pagination Formulas
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const displayStart = totalItems === 0 ? 0 : startIndex + 1;

  const paginatedData = useMemo(() => {
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, startIndex, endIndex]);

  const isSearchEmpty = !isLoading && data.length > 0 && filteredData.length === 0;
  const isPureEmpty = !isLoading && data.length === 0;

  return (
    <div className="rounded-2xl border border-slate-800/60 bg-[#141A28] overflow-hidden shadow-xl shadow-black/20">
      {/* Search & Actions Bar */}
      {(searchable || actionSlot) && (
        <div className="p-4 sm:p-5 border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {searchable ? (
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
                <FaSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#080D1A] border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              />
            </div>
          ) : (
            <div />
          )}

          {actionSlot && <div className="flex items-center gap-2">{actionSlot}</div>}
        </div>
      )}

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#172136] border-b border-slate-800/80">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`px-4 sm:px-6 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider ${
                    col.className || ''
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60">
            {isLoading ? (
              // 5 Skeleton Shimmer Rows
              Array.from({ length: 5 }).map((_, rIdx) => (
                <tr key={rIdx} className="animate-pulse">
                  {columns.map((_, cIdx) => (
                    <td key={cIdx} className="px-4 sm:px-6 py-4">
                      <div className="h-4 bg-slate-800/70 rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : isPureEmpty ? (
              // Pure Initial Empty State
              <tr>
                <td colSpan={columns.length} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <FaInbox className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white">{emptyTitle}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {emptyDescription}
                    </p>
                  </div>
                </td>
              </tr>
            ) : isSearchEmpty ? (
              // Search Empty State with Reset Button
              <tr>
                <td colSpan={columns.length} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-400">
                      <FaSearch className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">Data tidak ditemukan</h4>
                    <p className="text-xs text-slate-400">
                      Tidak ada data yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      onClick={handleResetSearch}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                    >
                      <FaRedo className="w-3 h-3" />
                      <span>Reset Pencarian</span>
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              // Normal Data Rows
              paginatedData.map((item, rowIdx) => (
                <tr
                  key={rowIdx}
                  onClick={() => onRowClick && onRowClick(item)}
                  className={`transition-colors duration-150 hover:bg-slate-800/30 ${
                    onRowClick ? 'cursor-pointer' : ''
                  }`}
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      className={`px-4 sm:px-6 py-4 text-sm text-slate-200 ${
                        col.className || ''
                      }`}
                    >
                      {col.cell
                        ? col.cell(item, startIndex + rowIdx)
                        : col.accessorKey
                        ? (item[col.accessorKey] as React.ReactNode)
                        : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {!isLoading && totalItems > 0 && (
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-800/60 bg-[#0F1626] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            Menampilkan <span className="font-semibold text-slate-200">{displayStart}</span> -{' '}
            <span className="font-semibold text-slate-200">{endIndex}</span> dari{' '}
            <span className="font-semibold text-slate-200">{totalItems}</span> data
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage <= 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700/60 bg-[#141A28] text-slate-300 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <FaChevronLeft className="w-3 h-3" />
              <span>Sebelumnya</span>
            </button>
            <span className="px-2 text-slate-400 font-medium">
              Hal {safeCurrentPage} dari {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage >= totalPages}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700/60 bg-[#141A28] text-slate-300 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Berikutnya</span>
              <FaChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
