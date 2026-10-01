import { BaseDataItem } from '@/shared/types/common';

export interface PersonAvatar {
  url: string;
  alt: string;
}

export interface Person extends BaseDataItem {
  id: string;
  fullName: string;
  slug: string;
  designation: string;
  email: string;
  phoneExtension?: string;
  roomNumber?: string;
  avatar: PersonAvatar;
  bio: string;
  researchTracks: string[];
  associatedLabs: string[];
  googleScholarUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  order: number;
}
