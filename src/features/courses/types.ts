import { BaseDataItem } from '@/shared/types/common';

export interface SuggestedBook {
  title: string;
  authors: string;
  libraryLink?: string;
}

export interface Course extends BaseDataItem {
  courseCode: string;
  title: string;
  credits: number;
  semester: number;
  curriculumVersion: string;
  isCore: boolean;
  ilos: string[];
  description: string;
  prerequisiteCodes: string[];
  suggestedBooks: SuggestedBook[];
}
