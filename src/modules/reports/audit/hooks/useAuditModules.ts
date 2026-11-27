// agritech-frontend/src/modules/reports/audit/hooks/useAuditModules.ts
'use client';

import { useState, useEffect } from 'react';
import { getAuditModules } from '../services/audit.service';

export const useAuditModules = () => {
  const [modules, setModules] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    const fetchModules = async () => {
      try {
        const res = await getAuditModules();
        if (mounted && res && res.data) {
          setModules(res.data);
        }
      } catch (e) {
        console.warn('Gagal memuat modul unik audit:', e);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    fetchModules();
    return () => {
      mounted = false;
    };
  }, []);

  return { modules, isLoading };
};
