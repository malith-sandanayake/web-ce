/**
 * Re-export all domain types from their respective features and shared common types.
 * Preserves 100% backward-compatibility for any imports from '@/types' or '../types'.
 */

export * from '@/shared/types/common';
export * from '@/features/projects/types';
export * from '@/features/people/types';
export * from '@/features/achievements/types';
export * from '@/features/alumni/types';
export * from '@/features/courses/types';
export * from '@/features/home/types';
