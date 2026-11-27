import React from 'react';
import { Metadata } from 'next';
import { TaxDashboardView } from '@/modules/finance/tax/views/TaxDashboardView';

export const metadata: Metadata = {
  title: 'Manajemen Perpajakan & PPh Final UMKM | AgriTech',
  description: 'Perhitungan otomatis PPh Final UMKM dan monitoring tenggat jatuh tempo pajak',
};

export default function TaxPage() {
  return <TaxDashboardView />;
}
