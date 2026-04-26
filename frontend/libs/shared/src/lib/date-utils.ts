/**
 * Shared date utility functions for consistent date formatting across all frontend apps
 */

export type DateFormatType =
  | 'short'
  | 'long'
  | 'full'
  | 'time'
  | 'datetime'
  | 'relative';

/**
 * Format a date string or Date object to a localized string
 * @param date - ISO date string or Date object
 * @param format - Format type (default: 'short')
 * @param locale - Locale string (default: 'en-US')
 * @returns Formatted date string
 */
export function formatDate(
  date: string | Date | null | undefined,
  format: DateFormatType = 'short',
  locale = 'en-US',
): string {
  if (!date) return '';

  const dateObj = typeof date === 'string' ? new Date(date) : date;

  // Check for invalid date
  if (isNaN(dateObj.getTime())) return '';

  switch (format) {
    case 'short':
      // e.g., "Jan 15, 2024"
      return dateObj.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });

    case 'long':
      // e.g., "January 15, 2024"
      return dateObj.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

    case 'full':
      // e.g., "Monday, January 15, 2024"
      return dateObj.toLocaleDateString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

    case 'time':
      // e.g., "3:45 PM"
      return dateObj.toLocaleTimeString(locale, {
        hour: 'numeric',
        minute: '2-digit',
      });

    case 'datetime':
      // e.g., "Jan 15, 2024, 3:45 PM"
      return dateObj.toLocaleString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });

    case 'relative':
      // e.g., "2 days ago", "in 3 hours"
      return getRelativeTimeString(dateObj);

    default:
      return dateObj.toLocaleDateString(locale);
  }
}

/**
 * Get relative time string (e.g., "2 days ago", "in 3 hours")
 */
function getRelativeTimeString(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (Math.abs(diffYear) > 0) {
    return diffYear > 0
      ? `${diffYear} year${diffYear > 1 ? 's' : ''} ago`
      : `in ${Math.abs(diffYear)} year${Math.abs(diffYear) > 1 ? 's' : ''}`;
  }
  if (Math.abs(diffMonth) > 0) {
    return diffMonth > 0
      ? `${diffMonth} month${diffMonth > 1 ? 's' : ''} ago`
      : `in ${Math.abs(diffMonth)} month${Math.abs(diffMonth) > 1 ? 's' : ''}`;
  }
  if (Math.abs(diffDay) > 0) {
    return diffDay > 0
      ? `${diffDay} day${diffDay > 1 ? 's' : ''} ago`
      : `in ${Math.abs(diffDay)} day${Math.abs(diffDay) > 1 ? 's' : ''}`;
  }
  if (Math.abs(diffHour) > 0) {
    return diffHour > 0
      ? `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`
      : `in ${Math.abs(diffHour)} hour${Math.abs(diffHour) > 1 ? 's' : ''}`;
  }
  if (Math.abs(diffMin) > 0) {
    return diffMin > 0
      ? `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`
      : `in ${Math.abs(diffMin)} minute${Math.abs(diffMin) > 1 ? 's' : ''}`;
  }
  return 'just now';
}

/**
 * Check if a date string or Date object is valid
 */
export function isValidDate(date: string | Date | null | undefined): boolean {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return !isNaN(dateObj.getTime());
}

/**
 * Convert a date to ISO string format for backend
 */
export function toISOString(date: string | Date | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return isValidDate(dateObj) ? dateObj.toISOString() : '';
}
