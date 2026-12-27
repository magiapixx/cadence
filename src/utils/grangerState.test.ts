import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeActiveMeterBars,
  cycleIndex,
  formatAnimatedStat,
  formatCounterRatio,
  formatTwoDigitIndex,
  getCarouselSlice,
  parseStatMetric,
  validateBookingForm,
} from './grangerState';
import {
  ABOUT_CONTENT,
  CAPTAINS,
  FAQ_ITEMS,
  JOIN_STEPS,
  MEMBERSHIP_PLANS,
  SPORT_DISCIPLINES,
  TESTIMONIALS,
  WEEKLY_ACTIVITIES,
} from './grangerData';

test('SPORT_DISCIPLINES includes all four padel court zones', () => {
  assert.deepEqual(
    SPORT_DISCIPLINES.map((item) => item.name),
    ['Center Panoramic', 'Coastal Outdoor', 'Americano Arena', 'Coaching Lab']
  );
});

test('WEEKLY_ACTIVITIES covers Americano Night, Morning Open Play, and Private Coaching', () => {
  assert.deepEqual(
    WEEKLY_ACTIVITIES.map((a) => a.title),
    ['Americano Night', 'Morning Open Play', 'Private Coaching']
  );
});

test('cycleIndex and getCarouselSlice wrap seamlessly', () => {
  assert.equal(cycleIndex(0, 1, 7), 1);
  assert.equal(cycleIndex(6, 1, 7), 0);
  assert.equal(cycleIndex(0, -1, 7), 6);

  const captainSlice = getCarouselSlice(CAPTAINS, 3, 3);
  assert.equal(captainSlice.length, 3);
  assert.equal(captainSlice[0].id, CAPTAINS[3].id);
  assert.equal(captainSlice[1].id, CAPTAINS[4].id);
  assert.equal(captainSlice[2].id, CAPTAINS[0].id);
});

test('formatTwoDigitIndex and formatCounterRatio render expected strings', () => {
  assert.equal(formatTwoDigitIndex(0), '01');
  assert.equal(formatTwoDigitIndex(6), '07');
  assert.equal(formatCounterRatio(0, 7, true), '01/7');
});

test('computeActiveMeterBars calculates 18 active bars for 90% recommendation', () => {
  assert.equal(computeActiveMeterBars(90, 20), 18);
  assert.equal(computeActiveMeterBars(100, 20), 20);
  assert.equal(computeActiveMeterBars(-10, 20), 0);
});

test('validateBookingForm rejects invalid inputs and accepts valid data', () => {
  const invalid = validateBookingForm({
    name: 'A',
    email: 'not-an-email',
    contextLabel: 'Join the community',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);

  const valid = validateBookingForm({
    name: 'Elena Rostova',
    email: 'elena@cadence.com',
    contextLabel: 'Club Membership ($59/mo)',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('parseStatMetric and formatAnimatedStat support integers and decimal K+ stats', () => {
  assert.deepEqual(parseStatMetric('3.2K+'), { target: 3.2, suffix: 'K+', decimals: 1 });
  assert.deepEqual(parseStatMetric('240+'), { target: 240, suffix: '+', decimals: 0 });
  assert.deepEqual(parseStatMetric('99%'), { target: 99, suffix: '%', decimals: 0 });

  assert.equal(formatAnimatedStat(3.2, 'K+', 1), '3.2K+');
  assert.equal(formatAnimatedStat(240, '+', 0), '240+');
  assert.equal(formatAnimatedStat(-5, '%', 0), '0%');
});

test('Sections datasets contain complete structured entries without duplicate profiles', () => {
  assert.equal(ABOUT_CONTENT.avatars.length, 4);
  assert.equal(ABOUT_CONTENT.impactNumbers.length, 4);
  assert.equal(JOIN_STEPS.length, 4);
  for (const [idx, step] of JOIN_STEPS.entries()) {
    assert.equal(step.number, formatTwoDigitIndex(idx));
    assert.ok(step.kicker.length > 0);
    assert.ok(step.image.startsWith('/src/assets/images/'));
    assert.ok(step.ctaLabel.length > 0);
  }
  assert.equal(MEMBERSHIP_PLANS.length, 3);
  assert.equal(TESTIMONIALS.length, 3);
  assert.equal(FAQ_ITEMS.length, 6);

  const testimonialNames = new Set(TESTIMONIALS.map((t) => t.author));
  const captainNames = new Set(CAPTAINS.map((c) => c.name));
  for (const name of testimonialNames) {
    assert.equal(captainNames.has(name), false, `Duplicate person across testimonials & captains: ${name}`);
  }

  for (const sport of SPORT_DISCIPLINES) {
    assert.equal(
      sport.venueLabel.toLowerCase().includes(sport.name.toLowerCase()),
      false,
      `venueLabel repeats sport name: ${sport.venueLabel}`
    );
  }
});

test('normalizeBallPixels lifts shadowed dark pixels toward bright lit felt', async () => {
  const { normalizeBallPixels } = await import('./ballTexture');
  // Pixel 0: dark underside shadow [110, 118, 12]; Pixel 1: already bright felt [230, 236, 110]
  const pixels = new Uint8ClampedArray([110, 118, 12, 255, 230, 236, 110, 255]);
  normalizeBallPixels(pixels);

  const liftedLum = 0.299 * pixels[0] + 0.587 * pixels[1] + 0.114 * pixels[2];
  assert.ok(liftedLum >= 200, `Expected shadowed pixel luminance >= 200, got ${liftedLum}`);
  assert.equal(pixels[4], 230);
  assert.equal(pixels[5], 236);
  assert.equal(pixels[6], 110);
});
