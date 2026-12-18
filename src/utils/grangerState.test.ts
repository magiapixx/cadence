import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSparklinePath,
  cycleIndex,
  filterProgramsByCategory,
  formatAnimatedStat,
  formatCounterRatio,
  formatTwoDigitIndex,
  getTestimonialTriplet,
  parseStatMetric,
  resolveActivityDisplay,
  validateBookingForm,
} from './grangerState';
import {
  ABOUT_CONTENT,
  ACTIVITY_CHANNELS,
  FEATURE_PILLARS,
  SPORT_DISCIPLINES,
  TESTIMONIALS,
  UPCOMING_PROGRAMS,
} from './grangerData';

test('SPORT_DISCIPLINES includes all seven Find Your Sport options', () => {
  assert.deepEqual(
    SPORT_DISCIPLINES.map((item) => item.name),
    ['Running', 'Cycling', 'Badminton', 'Basketball', 'Football', 'Tennis', 'Poundfit']
  );
});

test('cycleIndex wraps cleanly forward and backward', () => {
  assert.equal(cycleIndex(0, 1, 8), 1);
  assert.equal(cycleIndex(7, 1, 8), 0);
  assert.equal(cycleIndex(0, -1, 8), 7);
  assert.equal(cycleIndex(2, -1, 5), 1);
});

test('formatTwoDigitIndex and formatCounterRatio render expected strings', () => {
  assert.equal(formatTwoDigitIndex(0), '01');
  assert.equal(formatTwoDigitIndex(7), '08');
  assert.equal(formatCounterRatio(0, 8, true), '01/8');
  assert.equal(formatCounterRatio(0, 20, false), '1/20');
});

test('filterProgramsByCategory filters knockout and league competitions', () => {
  const knockouts = filterProgramsByCategory(UPCOMING_PROGRAMS, 'knockout');
  const leagues = filterProgramsByCategory(UPCOMING_PROGRAMS, 'league');
  assert.equal(knockouts.length, 4);
  assert.equal(leagues.length, 4);
  assert.equal(filterProgramsByCategory(UPCOMING_PROGRAMS, 'all').length, 8);
});

test('validateBookingForm rejects invalid inputs and accepts valid data', () => {
  const invalid = validateBookingForm({
    name: 'A',
    email: 'not-an-email',
    contextLabel: 'Join Now',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);

  const valid = validateBookingForm({
    name: 'Elena Rostova',
    email: 'elena@cadence.com',
    contextLabel: 'Join Now',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildSparklinePath produces smooth cubic Bezier curves and coordinates', () => {
  const result = buildSparklinePath([20, 40, 60], 200, 80);
  assert.equal(result.coords.length, 3);
  assert.ok(result.linePath.startsWith('M 0 '));
  assert.ok(result.linePath.includes('C '));
  assert.ok(result.areaPath.endsWith('Z'));
});

test('resolveActivityDisplay syncs pillar presets with activity channels', () => {
  const telemetry = FEATURE_PILLARS[0];
  const apparel = FEATURE_PILLARS[1];
  const walking = ACTIVITY_CHANNELS[0];
  const workout = ACTIVITY_CHANNELS[2];

  const base = resolveActivityDisplay(telemetry, walking);
  assert.equal(base.totalCalories, '2.780');
  assert.equal(base.percentLabel, '87%');
  assert.equal(base.summary, walking.summary);

  const synced = resolveActivityDisplay(apparel, workout);
  assert.equal(synced.totalCalories, '3.430');
  assert.equal(synced.percentLabel, '93%');
  assert.equal(synced.summary, apparel.summary);
  assert.equal(synced.points.length, workout.points.length);
});

test('getTestimonialTriplet returns wrapped prev, current, and next items', () => {
  const firstTriplet = getTestimonialTriplet(TESTIMONIALS, 0);
  assert.equal(firstTriplet.current.author, 'Sofia Alvarez');
  assert.equal(firstTriplet.prev.author, 'Devon Takahashi');
  assert.equal(firstTriplet.next.author, 'Benedeta Chan');

  const lastTriplet = getTestimonialTriplet(TESTIMONIALS, TESTIMONIALS.length - 1);
  assert.equal(lastTriplet.current.author, 'Devon Takahashi');
  assert.equal(lastTriplet.next.author, 'Sofia Alvarez');
});

test('ABOUT_CONTENT defines metrics, quote, and 4 verified athlete avatars', () => {
  assert.equal(ABOUT_CONTENT.avatars.length, 4);
  assert.ok(ABOUT_CONTENT.leftStatValue.length > 0);
  assert.ok(ABOUT_CONTENT.centerStatValue.length > 0);
  assert.ok(ABOUT_CONTENT.limeStatValue.length > 0);
  assert.ok(ABOUT_CONTENT.darkBarValue.length > 0);
});

test('parseStatMetric and formatAnimatedStat preserve suffixes and interpolate integers', () => {
  assert.deepEqual(parseStatMetric('140+'), { target: 140, suffix: '+' });
  assert.deepEqual(parseStatMetric('100%'), { target: 100, suffix: '%' });
  assert.deepEqual(parseStatMetric('18k+'), { target: 18, suffix: 'k+' });
  assert.deepEqual(parseStatMetric('20+'), { target: 20, suffix: '+' });

  assert.equal(formatAnimatedStat(0, 'k+'), '0k+');
  assert.equal(formatAnimatedStat(9.6, 'k+'), '10k+');
  assert.equal(formatAnimatedStat(140, '+'), '140+');
  assert.equal(formatAnimatedStat(-3, '%'), '0%');
});
