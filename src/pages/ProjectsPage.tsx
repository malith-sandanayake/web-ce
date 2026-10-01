import React, { useState, useMemo } from 'react';
import { Project } from '@/features/projects/types';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { ProjectDetailView } from '@/features/projects/components/ProjectDetailView';
import { FilterBar } from '@/shared/components/ui/FilterBar';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { EngineeringGridBackground, SignalWaveformDivider } from '@/shared/components/ui/EngineeringAccents';
import { Search } from 'lucide-react';

export interface ProjectsPageProps {
  projects: Project[];
  selectedProjectSlug?: string | null;
  onSelectProjectSlug: (slug: string | null) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  selectedProjectSlug,
  onSelectProjectSlug,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const activeProject = useMemo(() => {
    if (!selectedProjectSlug) return null;
    return projects.find((p) => p.slug === selectedProjectSlug) || null;
  }, [projects, selectedProjectSlug]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.batch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.courseCode && p.courseCode.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTag = selectedTag === 'All' || p.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [projects, searchQuery, selectedTag]);

  if (activeProject) {
    return (
      <ProjectDetailView
        project={activeProject}
        allProjects={projects}
        onBack={() => onSelectProjectSlug(null)}
        onSelectProjectSlug={onSelectProjectSlug}
      />
    );
  }

  return (
    <div className="relative min-h-screen py-10 transition-colors">
      <EngineeringGridBackground />

      <div className="max-w-default mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Departmental Research & Engineering Highlights"
          title="Projects Hub"
          description="Curated undergraduate research, capstone projects, and laboratory builds. Intelligent recommendation enabled via matching research taxonomies."
          align="left"
        />

        <div className="mt-8 mb-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-tertiary" />
            <input
              type="text"
              placeholder="Search projects, tags, courses (e.g. CO2060), or batches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-border-hairline rounded-sm text-body-sm text-content-primary placeholder:text-content-tertiary focus:outline-none focus:border-accent"
            />
          </div>

          <FilterBar
            categories={allTags}
            selectedCategory={selectedTag}
            onSelectCategory={setSelectedTag}
          />
        </div>

        <SignalWaveformDivider className="mb-10 opacity-40" />

        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center bg-surface border border-border-hairline rounded-md space-y-2">
            <p className="text-body font-medium text-content-primary">
              No engineering projects match your criteria
            </p>
            <p className="text-body-sm text-content-secondary">
              Try adjusting your query or resetting active filter tags.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => onSelectProjectSlug(p.slug)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
