import { BaseDataItem } from '@/shared/types/common';

export interface ProjectTeamMember {
  name: string;
  regNo?: string;
  github?: string;
  linkedin?: string;
}

export interface ProjectThumbnail {
  url: string;
  alt: string;
  focalPoint?: { x: number; y: number };
}

export type ProjectCategory =
  | 'undergraduate_research'
  | 'capstone'
  | 'course_specific'
  | 'industry_collab';

export interface Project extends BaseDataItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  courseCode?: string;
  batch: string;
  academicYear: number;
  thumbnail: ProjectThumbnail;
  coverImage?: string;
  tags: string[];
  teamMembers: ProjectTeamMember[];
  supervisors: string[];
  githubUrl?: string;
  demoUrl?: string;
  isHighlight: boolean;
  publishedAt: string;
}
