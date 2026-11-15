import React from 'react';
import { ProjectsPage, ProjectsPageProps } from '@/pages/ProjectsPage';

export const ProjectsHub: React.FC<ProjectsPageProps> = (props) => {
  return <ProjectsPage {...props} />;
};
