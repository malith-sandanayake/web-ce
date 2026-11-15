/**
 * Common Data Integrity and Base Types
 */

export type DataStatus = 'verified' | 'placeholder';

export interface BaseDataItem {
  dataStatus: DataStatus;
  sourceUrl?: string;
  sourceFile?: string;
}
