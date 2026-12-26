export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return '—';
  const d = parseLocalDate(isoDate);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '—';
  const d = parseLocalDate(isoDate);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTodayBanner(): string {
  const now = new Date();
  return now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning, Student!';
  if (hour < 17) return 'Good Afternoon, Student!';
  return 'Good Evening, Student!';
}

export function getDaysRemaining(isoDate: string): number {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const target = parseLocalDate(isoDate);
  const diffMs = target.getTime() - todayStart.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDaysRemainingLabel(days: number): string {
  if (days < 0) {
    const abs = Math.abs(days);
    return abs === 1 ? '1 day ago' : `${abs} days ago`;
  }
  if (days === 0) return 'Due today';
  if (days === 1) return 'Tomorrow';
  return `${days} days left`;
}

export function isDateInRange(dateIso: string, startIso: string, endIso?: string): boolean {
  if (!endIso) return dateIso === startIso;
  return dateIso >= startIso && dateIso <= endIso;
}

export function isRecentNotice(isoDate: string, withinDays = 10): boolean {
  const days = getDaysRemaining(isoDate);
  return days <= 0 && days >= -withinDays;
}
