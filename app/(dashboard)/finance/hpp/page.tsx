import React from 'react';
import { Metadata } from 'next';
import { HppListView } from '@/modules/finance/hpp/views/HppListView';

export const metadata: Metadata = {
  title: 'Analisa HPP & Profitabilitas Sesi | AgriTech',
  description: 'Evaluasi realisasi harga pokok produksi dan unit economics kebun',
};

export default function HppPage() {
  return <HppListView />;
}
