import { StatItem } from '../types';

export const STATS: StatItem[] = [
  {
    id: 'stat-faculty',
    value: '14',
    label: 'Academic Staff',
    description: 'Permanent professors and senior lecturers on faculty',
    isNumeric: true,
    dataStatus: 'verified',
    sourceUrl: 'https://people.ce.pdn.ac.lk/staff/academic/'
  },
  {
    id: 'stat-cohorts',
    value: '29',
    label: 'Engineering Cohorts',
    description: 'Consecutive student batches from E96 through E24',
    isNumeric: true,
    dataStatus: 'verified',
    sourceUrl: 'https://people.ce.pdn.ac.lk/alumni/'
  },
  {
    id: 'stat-curriculum',
    value: 'Rev 2022',
    label: 'Curriculum Standard',
    description: 'Outcome-based undergraduate curriculum structure',
    isNumeric: false,
    dataStatus: 'verified',
    sourceUrl: 'https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/'
  },
  {
    id: 'stat-specializations',
    value: 'Core & Electives',
    label: 'Systems Focus',
    description: 'Embedded hardware, network engineering, and software systems',
    isNumeric: false,
    dataStatus: 'verified',
    sourceUrl: 'https://www.ce.pdn.ac.lk/courses/undergraduate/'
  }
];
