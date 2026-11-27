import React, { useMemo } from 'react';
import { FormItemRowState } from './PurchaseItemRow';

interface CostDistributionPreviewProps {
  items: FormItemRowState[];
  globalDiscount: number;
  globalShipping: number;
}

export interface DistributedItemResult {
  itemName: string;
  quantity: number;
  unit: string;
  subtotal: number;
  discount: number;
  shipping: number;
  totalCost: number;
  effectiveUnitCost: number;
  allocationType: string;
  dailyRate: number;
}

export const CostDistributionPreview: React.FC<CostDistributionPreviewProps> = ({
  items,
  globalDiscount = 0,
  globalShipping = 0,
}) => {
  const calculation = useMemo(() => {
    const validItems = items.filter((i) => (i.quantity || 0) > 0 && (i.price_per_unit || 0) >= 0);
    const subtotalHeader = validItems.reduce(
      (sum, item) => sum + (item.quantity || 0) * (item.price_per_unit || 0),
      0
    );

    const safeDiscount = Math.max(0, globalDiscount || 0);
    const safeShipping = Math.max(0, globalShipping || 0);
    const totalAmount = Math.max(0, subtotalHeader - safeDiscount + safeShipping);

    if (validItems.length === 0 || subtotalHeader <= 0) {
      return {
        subtotalHeader,
        totalAmount,
        distributedItems: [],
        isInvariantValid: true,
      };
    }

    const m = validItems.length;
    let accumulatedDiscount = 0;
    let accumulatedShipping = 0;
    const distributedItems: DistributedItemResult[] = [];

    for (let i = 0; i < m; i++) {
      const it = validItems[i];
      const itemSubtotal = (it.quantity || 0) * (it.price_per_unit || 0);

      let itemDiscount = 0;
      let itemShipping = 0;

      if (i < m - 1) {
        const ratio = itemSubtotal / subtotalHeader;
        itemDiscount = Math.round(safeDiscount * ratio * 100) / 100;
        itemShipping = Math.round(safeShipping * ratio * 100) / 100;
        accumulatedDiscount += itemDiscount;
        accumulatedShipping += itemShipping;
      } else {
        // Penny Reconciliation on last item
        itemDiscount = Math.max(0, Math.round((safeDiscount - accumulatedDiscount) * 100) / 100);
        itemShipping = Math.max(0, Math.round((safeShipping - accumulatedShipping) * 100) / 100);
      }

      const totalCost = Math.round((itemSubtotal - itemDiscount + itemShipping) * 100) / 100;
      const effectiveUnitCost =
        it.quantity > 0 ? Math.round((totalCost / it.quantity) * 100) / 100 : 0;

      const days = it.allocation_days || (it.allocation_type === 'Shared' ? 365 : 730);
      const dailyRate =
        it.allocation_type === 'Direct'
          ? totalCost
          : Math.round((totalCost / days) * 100) / 100;

      distributedItems.push({
        itemName: it.item_name || `Barang #${i + 1}`,
        quantity: it.quantity,
        unit: it.unit || 'UNIT',
        subtotal: itemSubtotal,
        discount: itemDiscount,
        shipping: itemShipping,
        totalCost,
        effectiveUnitCost,
        allocationType: it.allocation_type,
        dailyRate,
      });
    }

    const sumCost = distributedItems.reduce((acc, cur) => acc + cur.totalCost, 0);
    const isInvariantValid = Math.abs(sumCost - totalAmount) < 0.05;

    return {
      subtotalHeader,
      totalAmount,
      distributedItems,
      isInvariantValid,
    };
  }, [items, globalDiscount, globalShipping]);

  if (calculation.distributedItems.length === 0) {
    return null;
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
          <span>🧮</span>
          <span>Preview Distribusi Biaya Proporsional & HPP Efektif (Penny Reconciled)</span>
        </span>
        <span
          className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
            calculation.isInvariantValid
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
              : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
          }`}
        >
          {calculation.isInvariantValid ? '✓ Invarian 100% Selaras' : '⚠️ Selisih Penyesuaian'}
        </span>
      </div>

      <div className="space-y-1.5 text-xs">
        {calculation.distributedItems.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-2 rounded-lg bg-[#141A28]/60 border border-slate-800/80 gap-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-mono text-[11px]">#{idx + 1}</span>
              <span className="font-medium text-slate-200">{item.itemName}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                {item.allocationType}
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 justify-between sm:justify-end">
              {item.discount > 0 && (
                <span className="text-rose-400" translate="no">
                  -Rp {item.discount.toLocaleString('id-ID')}
                </span>
              )}
              {item.shipping > 0 && (
                <span className="text-sky-400" translate="no">
                  +Rp {item.shipping.toLocaleString('id-ID')}
                </span>
              )}
              <span className="text-emerald-400 font-semibold" translate="no">
                Net: Rp {item.totalCost.toLocaleString('id-ID')}
              </span>
              <span className="text-slate-300 bg-slate-800/70 px-2 py-0.5 rounded" translate="no">
                HPP: Rp {item.effectiveUnitCost.toLocaleString('id-ID')}/{item.unit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
