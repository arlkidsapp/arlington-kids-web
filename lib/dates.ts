import { format, parseISO, isToday, isTomorrow, isThisWeek, addDays } from 'date-fns';

/**
 * Format date for display - "Mon, Feb 19" or "Today" or "Tomorrow"
 */
export function formatEventDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    
    return format(date, 'EEE, MMM d');
  } catch {
    return dateString;
  }
}

/**
 * Get day number and month for badge
 */
export function getDateBadge(dateString: string): { day: string; month: string } {
  try {
    const date = parseISO(dateString);
    return {
      day: format(date, 'd'),
      month: format(date, 'MMM').toUpperCase(),
    };
  } catch {
    return { day: '?', month: 'JAN' };
  }
}

/**
 * Format full date - "Monday, February 19, 2026"
 */
export function formatFullDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, 'EEEE, MMMM d, yyyy');
  } catch {
    return dateString;
  }
}

/**
 * Check if event is happening this week
 */
export function isEventThisWeek(dateString: string): boolean {
  try {
    return isThisWeek(parseISO(dateString));
  } catch {
    return false;
  }
}

/**
 * Check if event is on weekend
 */
export function isWeekend(dateString: string): boolean {
  try {
    const date = parseISO(dateString);
    const day = date.getDay();
    return day === 0 || day === 6;
  } catch {
    return false;
  }
}

/**
 * Sort events by date
 */
export function sortEventsByDate<T extends { date: string }>(events: T[]): T[] {
  return [...events].sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Group events by date
 */
export function groupEventsByDate<T extends { date: string }>(events: T[]): Record<string, T[]> {
  const grouped: Record<string, T[]> = {};
  
  events.forEach(event => {
    if (!grouped[event.date]) {
      grouped[event.date] = [];
    }
    grouped[event.date].push(event);
  });
  
  return grouped;
}
