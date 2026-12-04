'use client';

import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { PillarsGridSection } from '../components/PillarsGridSection';
import { WorkflowSection } from '../components/WorkflowSection';
import { ArchitectureSection } from '../components/ArchitectureSection';
import { FinalCtaSection } from '../components/FinalCtaSection';

export const LandingView: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-[#0B1121]">
      <HeroSection />
      <PillarsGridSection />
      <WorkflowSection />
      <ArchitectureSection />
      <FinalCtaSection />
    </div>
  );
};
