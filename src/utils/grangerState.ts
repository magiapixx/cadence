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

export function buildSparklinePath(points: number[], width: number, height: number): {
  linePath: string;
  areaPath: string;
  coords: Array<{ x: number; y: number }>;
} {
  if (points.length === 0) {
    return { linePath: '', areaPath: '', coords: [] };
  }

  const minVal = Math.min(...points) - 8;
  const maxVal = Math.max(...points) + 8;
  const range = Math.max(maxVal - minVal, 1);
  const stepX = points.length > 1 ? width / (points.length - 1) : width;

  const coords = points.map((val, idx) => {
    const x = Number((idx * stepX).toFixed(2));
    const normalized = (val - minVal) / range;
    const y = Number((height - normalized * height).toFixed(2));
    return { x, y };
  });

  const lineParts = coords.map((pt, idx) => {
    if (idx === 0) {
      return `M ${pt.x} ${pt.y}`;
    }
    const prev = coords[idx - 1];
    const cpX = Number(((prev.x + pt.x) / 2).toFixed(2));
    return `C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
  });

  const linePath = lineParts.join(' ');
  const last = coords[coords.length - 1];
  const first = coords[0];
  const areaPath = `${linePath} L ${last.x} ${height} L ${first.x} ${height} Z`;

  return { linePath, areaPath, coords };
}

export interface ActivityDisplayState {
  totalCalories: string;
  percentLabel: string;
  summary: string;
  points: number[];
}

export function resolveActivityDisplay(
  pillar: {
    percentOffset: number;
    calorieBonus: number;
    summary: string;
    curveBias: number[];
  },
  channel: {
    totalCalories: string;
    percentLabel: string;
    summary: string;
    points: number[];
  },
  preferChannelSummary = false
): ActivityDisplayState {
  const baseCalories = parseInt(channel.totalCalories.replace(/\./g, ''), 10) || 0;
  const totalCalNum = baseCalories + pillar.calorieBonus;
  const totalCalories = String(totalCalNum).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const basePercent = parseInt(channel.percentLabel.replace(/%/g, ''), 10) || 0;
  const percent = Math.min(99, Math.max(1, basePercent + pillar.percentOffset));

  const points = channel.points.map(
    (pt, idx) => pt + (pillar.curveBias[idx] ?? 0)
  );

  const summary = preferChannelSummary
    ? channel.summary
    : pillar.summary || channel.summary;

  return {
    totalCalories,
    percentLabel: `${percent}%`,
    summary,
    points,
  };
}

export function getTestimonialTriplet<T>(
  items: T[],
  activeIndex: number
): { prev: T; current: T; next: T } {
  const total = items.length;
  const safeCurrent = cycleIndex(activeIndex, 0, total);
  const prevIdx = cycleIndex(safeCurrent, -1, total);
  const nextIdx = cycleIndex(safeCurrent, 1, total);
  return {
    prev: items[prevIdx],
    current: items[safeCurrent],
    next: items[nextIdx],
  };
}

export interface ParsedStatMetric {
  target: number;
  suffix: string;
}

export function parseStatMetric(raw: string): ParsedStatMetric {
  const match = raw.trim().match(/^(\d+)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw };
  }
  return {
    target: Number.parseInt(match[1], 10),
    suffix: match[2],
  };
}

export function formatAnimatedStat(value: number, suffix: string): string {
  const clamped = Math.max(0, Math.round(value));
  return `${clamped}${suffix}`;
}
