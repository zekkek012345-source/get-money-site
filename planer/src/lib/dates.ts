import type { Locale } from './i18n';
import type { HorizonDays } from './types';

const ukDays = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'];
const ukMonths = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];

export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function dayKeysForHorizon(horizon: HorizonDays): string[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: horizon + 1 }, (_, i) => toDateKey(addDays(today, i)));
}

export function formatDayHeading(dateKey: string, locale: Locale = 'uk'): string {
  const today = toDateKey();
  const tomorrow = toDateKey(addDays(new Date(), 1));
  const date = parseDateKey(dateKey);
  const localeTag = locale === 'uk' ? 'uk-UA' : 'en-US';

  if (locale === 'uk') {
    const label = `${ukDays[date.getDay()]}, ${date.getDate()} ${ukMonths[date.getMonth()]}`;
    if (dateKey === today) return `Сьогодні · ${label}`;
    if (dateKey === tomorrow) return `Завтра · ${label}`;
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  const label = date.toLocaleDateString(localeTag, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  if (dateKey === today) return `Today · ${label}`;
  if (dateKey === tomorrow) return `Tomorrow · ${label}`;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatShortDate(dateKey: string, locale: Locale = 'uk'): string {
  const date = parseDateKey(dateKey);
  if (locale === 'uk') {
    return `${date.getDate()} ${ukMonths[date.getMonth()]} ${date.getFullYear()}`;
  }
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatMoney(amount: number, locale: Locale = 'uk'): string {
  return new Intl.NumberFormat(locale === 'uk' ? 'uk-UA' : 'en-US', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatTimeLabel(iso: string, locale: Locale = 'uk'): string {
  const date = new Date(iso);
  return date.toLocaleTimeString(locale === 'uk' ? 'uk-UA' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
