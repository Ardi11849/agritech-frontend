import React from 'react';
import { Metadata } from 'next';
import { RHPPDetailView } from '@/modules/finance/hpp/views/RHPPDetailView';

export const metadata: Metadata = {
  title: 'Detail Realisasi HPP Sesi | AgriTech',
  description: 'Laporan rincian biaya langsung, alokasi prorata, dan unit economics per kg',
};

interface RHPPPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RHPPPage({ params }: RHPPPageProps) {
  const resolvedParams = await params;
  return <RHPPDetailView sessionId={resolvedParams.id} />;
}
