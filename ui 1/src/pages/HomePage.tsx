import React from 'react';
import { Project } from '@/features/projects/types';
import { PROJECTS } from '@/features/projects/data/projects';
import { ACHIEVEMENTS } from '@/features/achievements/data/achievements';
import { STATS } from '@/features/home/data/stats';
import { HeroSection } from '@/features/home/components/HeroSection';
import { DepartmentStats } from '@/features/home/components/DepartmentStats';
import { FeaturedResearch } from '@/features/home/components/FeaturedResearch';
import { AudienceGateways } from '@/features/home/components/AudienceGateways';
import { RecentHonors } from '@/features/home/components/RecentHonors';
import { SystemsBand } from '@/features/home/components/SystemsBand';

export interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProject: (project: Project) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  return (
    <div className="min-h-screen py-8 md:py-16 transition-colors">
      <HeroSection onNavigate={onNavigate} />
      <DepartmentStats stats={STATS} />
      <FeaturedResearch
        projects={PROJECTS}
        onNavigate={onNavigate}
        onSelectProject={onSelectProject}
      />
      <AudienceGateways onNavigate={onNavigate} />
      <RecentHonors achievements={ACHIEVEMENTS} />
      <SystemsBand />
    </div>
  );
};
