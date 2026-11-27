import React from 'react';
import { FaCheck, FaTruck } from 'react-icons/fa';
import { SaleItem } from '../types';

interface QuickStatusDropdownProps {
  sale: SaleItem;
  onMarkAsRealized: (sale: SaleItem) => void;
  onMarkAsPaid: (sale: SaleItem) => void;
}

export const QuickStatusDropdown: React.FC<QuickStatusDropdownProps> = ({
  sale,
  onMarkAsRealized,
  onMarkAsPaid,
}) => {
  const canRealize = sale.status === 'Order';
  const canPay = sale.payment_status === 'Piutang';

  if (!canRealize && !canPay) {
    return (
      <span className="text-[11px] text-slate-500 font-medium">
        ✓ Lengkap
      </span>
    );
  }

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {canRealize && (
        <button
          type="button"
          onClick={() => onMarkAsRealized(sale)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all cursor-pointer shadow-xs"
          title="Realisasikan Pesanan Panen"
        >
          <FaTruck className="w-2.5 h-2.5" />
          <span>Kirim/Realisasi</span>
        </button>
      )}

      {canPay && (
        <button
          type="button"
          onClick={() => onMarkAsPaid(sale)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all cursor-pointer shadow-xs"
          title="Tandai Invoice Lunas"
        >
          <FaCheck className="w-2.5 h-2.5" />
          <span>Tandai Lunas</span>
        </button>
      )}
    </div>
  );
};
