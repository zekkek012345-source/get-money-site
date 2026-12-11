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

export function formatDayHeading(dateKey: string): string {
  const today = toDateKey();
  const tomorrow = toDateKey(addDays(new Date(), 1));
  const date = parseDateKey(dateKey);
  const label = `${ukDays[date.getDay()]}, ${date.getDate()} ${ukMonths[date.getMonth()]}`;

  if (dateKey === today) return `Сьогодні · ${label}`;
  if (dateKey === tomorrow) return `Завтра · ${label}`;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatShortDate(dateKey: string): string {
  const date = parseDateKey(dateKey);
  return `${date.getDate()} ${ukMonths[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatTimeLabel(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
}
