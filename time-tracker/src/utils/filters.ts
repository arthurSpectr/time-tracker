import type { TimeEntry } from '../types';

export const filterEntriesByPeriod = (
  entries: TimeEntry[],
  period: 'today' | 'week' | 'month' | 'all'
): TimeEntry[] => {
  if (period === 'all') {
    return entries;
  }

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  let startDate: Date;

  switch (period) {
    case 'today':
      startDate = startOfToday;
      break;
    case 'week':
      startDate = new Date(startOfToday);
      startDate.setDate(startDate.getDate() - 7);
      break;
    case 'month':
      startDate = new Date(startOfToday);
      startDate.setMonth(startDate.getMonth() - 1);
      break;
    default:
      return entries;
  }

  return entries.filter((entry) => entry.startTime >= startDate);
};

export const getTotalDuration = (entries: TimeEntry[]): number => {
  return entries.reduce((sum, entry) => sum + entry.duration, 0);
};

export const getEntriesCount = (entries: TimeEntry[]): number => {
  return entries.length;
};