import { BaseDataItem } from '@/shared/types/common';

export interface StatItem extends BaseDataItem {
  id: string;
  value: string;
  label: string;
  description?: string;
  isNumeric?: boolean;
}

export type ArticleCategory =
  | 'student_project_feature'
  | 'faculty_research'
  | 'hackathon_victory'
  | 'department_announcement';

export interface ArticleThumbnail {
  url: string;
  alt: string;
}

export interface Article extends BaseDataItem {
  id: string;
  title: string;
  slug: string;
  isWeeklyArticle: boolean;
  category: ArticleCategory;
  authorName: string;
  authorRole: string;
  publishedDate: string;
  thumbnail: ArticleThumbnail;
  excerpt: string;
  content: string;
  tags: string[];
  externalUrl?: string;
  status: 'draft' | 'pending_approval' | 'published';
}
