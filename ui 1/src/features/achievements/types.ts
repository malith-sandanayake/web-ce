import { BaseDataItem } from '@/shared/types/common';

export type AchievementPositionTier =
  | 'Champions'
  | '1st Runner-Up'
  | '2nd Runner-Up'
  | 'Finalist'
  | 'Special Award';

export interface AchievementThumbnail {
  url: string;
  alt: string;
}

export interface Achievement extends BaseDataItem {
  id: string;
  title: string;
  slug: string;
  competitionName: string;
  positionTier: AchievementPositionTier;
  dateAwarded: string;
  projectTitle: string;
  teamName: string;
  teamMembers: string[];
  mentors?: string[];
  thumbnail: AchievementThumbnail;
  summary: string;
  externalPressUrl?: string;
}
