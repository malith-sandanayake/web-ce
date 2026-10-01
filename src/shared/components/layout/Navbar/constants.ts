import { LucideIcon, GraduationCap, Users, Building, Code2 } from 'lucide-react';

export interface NavLinkItem {
  label: string;
  path: string;
}

export interface AudienceGatewayItem {
  title: string;
  icon: LucideIcon;
  description: string;
  path: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Overview', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Alumni Hub', path: '/alumni' },
  { label: 'Design System', path: '/design-preview' },
];

export const AUDIENCE_GATEWAYS: AudienceGatewayItem[] = [
  {
    title: 'Prospective Students',
    icon: GraduationCap,
    description: 'Degree pathways, entry criteria & student life',
    path: '/#prospective',
  },
  {
    title: 'Current Students',
    icon: Code2,
    description: 'Course catalogs, lab schedules & student repos',
    path: '/#current-students',
  },
  {
    title: 'Alumni Network',
    icon: Users,
    description: 'Startup showcase, milestone stories & community',
    path: '/alumni',
  },
  {
    title: 'Industry & Partners',
    icon: Building,
    description: 'Research lab collaborations & recruitment pipelines',
    path: '/#industry',
  },
];
