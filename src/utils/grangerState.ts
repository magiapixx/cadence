import type { ProgramCategory, ProgramItem } from './grangerData';

export function cycleIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((current + delta) % total + total) % total;
}

export function formatTwoDigitIndex(indexZeroBased: number): string {
  return String(indexZeroBased + 1).padStart(2, '0');
}

export function formatCounterRatio(
  indexZeroBased: number,
  total: number,
  padCurrent = true
): string {
  const current = padCurrent
    ? formatTwoDigitIndex(indexZeroBased)
    : String(indexZeroBased + 1);
  return `${current}/${total}`;
}

export function filterProgramsByCategory(
  programs: ProgramItem[],
  category: ProgramCategory | 'all'
): ProgramItem[] {
  if (category === 'all') {
    return programs;
  }
  return programs.filter((item) => item.category === category);
}

export function getCarouselSlice<T>(
  items: T[],
  startIndex: number,
  visibleCount: number
): T[] {
  if (items.length === 0 || visibleCount <= 0) {
    return [];
  }
  const count = Math.min(visibleCount, items.length);
  const safeStart = cycleIndex(startIndex, 0, items.length);
  const result: T[] = [];
  for (let i = 0; i < count; i += 1) {
    result.push(items[(safeStart + i) % items.length]);
  }
  return result;
}

export function computeActiveMeterBars(percent: number, totalBars = 20): number {
  if (totalBars <= 0) {
    return 0;
  }
  const clamped = Math.min(100, Math.max(0, percent));
  return Math.round((clamped / 100) * totalBars);
}

export interface BookingInput {
  name: string;
  email: string;
  contextLabel: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    email?: string;
  };
}

export function validateBookingForm(input: BookingInput): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface ParsedStatMetric {
  target: number;
  suffix: string;
  decimals: number;
}

export function parseStatMetric(raw: string): ParsedStatMetric {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw, decimals: 0 };
  }
  const numStr = match[1];
  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
  return {
    target: Number.parseFloat(numStr),
    suffix: match[2],
    decimals,
  };
}

export function formatAnimatedStat(
  value: number,
  suffix: string,
  decimals = 0
): string {
  const clamped = Math.max(0, value);
  if (decimals > 0) {
    return `${clamped.toFixed(decimals)}${suffix}`;
  }
  return `${Math.round(clamped)}${suffix}`;
}
