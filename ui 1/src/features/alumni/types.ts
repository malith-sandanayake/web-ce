import { BaseDataItem } from '@/shared/types/common';

export interface AlumniPhoto {
  url: string;
  alt: string;
}

export interface AlumniStory extends BaseDataItem {
  id: string;
  alumniName: string;
  slug: string;
  batch: string;
  graduationYear: number;
  currentTitle: string;
  companyName: string;
  companyUrl?: string;
  isStartupFounder: boolean;
  featuredQuote: string;
  narrative: string;
  photo: AlumniPhoto;
  linkedinUrl?: string;
}
