"use client";

import React, { ReactNode, useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { DashboardHeader } from '../components/DashboardHeader';
import { ModuleGroup } from '@/modules/auth/types/role';

interface DashboardLayoutProps {
  children: ReactNode;
  moduleGroups: ModuleGroup[];
  user?: {
    username: string;
    roleName: string;
  };
}

export const DashboardLayout = ({ children, moduleGroups, user }: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    document.title = 'AgriTech — Smart Aeroponic ERP';
    document.documentElement.classList.add('overflow-hidden');
    document.body.classList.add('overflow-hidden');
    return () => {
      document.documentElement.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  return (
    <div className="h-screen w-full flex text-slate-100 font-sans overflow-hidden" style={{ backgroundColor: '#0B1121' }}>
      
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 lg:hidden transition-opacity backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        moduleGroups={moduleGroups} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        user={user}
      />
      
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          moduleGroups={moduleGroups}
          user={user}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto w-full animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
