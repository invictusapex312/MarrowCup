import { SITE_CONFIG } from '../content/site';
import type { DayHours } from '../content/types';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat(SITE_CONFIG.locale, {
    style: 'currency',
    currency: SITE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTime12h(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${suffix}` : `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatHoursRange(entry: DayHours): string {
  if (entry.closed || !entry.open || !entry.close) {
    return 'Closed';
  }
  return `${formatTime12h(entry.open)} – ${formatTime12h(entry.close)}`;
}

export interface CafeOpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentDayIndex: number;
  currentTimeFormatted: string;
}

function getTimeInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  let hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  if (hour === 24) hour = 0;

  return {
    dayIndex: weekdayMap[weekday] ?? 1,
    minutes: hour * 60 + minute,
    formatted: formatTime12h(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`),
  };
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function getCafeOpenStatus(
  now: Date = new Date(),
  hours: readonly DayHours[] = SITE_CONFIG.hours,
  timeZone: string = SITE_CONFIG.timezone
): CafeOpenStatus {
  const { dayIndex, minutes, formatted } = getTimeInZone(now, timeZone);
  const today = hours.find((h) => h.dayIndex === dayIndex);

  if (today && !today.closed && today.open && today.close) {
    const openMin = parseMinutes(today.open);
    const closeMin = parseMinutes(today.close);

    if (minutes >= openMin && minutes < closeMin) {
      return {
        isOpen: true,
        label: 'Open now',
        detail: `Closes at ${formatTime12h(today.close)}`,
        currentDayIndex: dayIndex,
        currentTimeFormatted: formatted,
      };
    }

    if (minutes < openMin) {
      return {
        isOpen: false,
        label: 'Closed now',
        detail: `Opens today at ${formatTime12h(today.open)}`,
        currentDayIndex: dayIndex,
        currentTimeFormatted: formatted,
      };
    }
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextEntry = hours.find((h) => h.dayIndex === nextIdx);
    if (nextEntry && !nextEntry.closed && nextEntry.open) {
      const when = offset === 1 ? 'tomorrow' : nextEntry.day;
      return {
        isOpen: false,
        label: 'Closed now',
        detail: `Opens ${when} at ${formatTime12h(nextEntry.open)}`,
        currentDayIndex: dayIndex,
        currentTimeFormatted: formatted,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Closed',
    detail: 'Check back soon',
    currentDayIndex: dayIndex,
    currentTimeFormatted: formatted,
  };
}
