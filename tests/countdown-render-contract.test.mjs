import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  copy,
  festival,
  headliners,
  heroSlides,
  localArtists,
  scheduleRows,
  ticketTiers,
} from '../src/content/festival.ts';
import { countdownValues } from '../src/lib/countdown.ts';

const page = await readFile(new URL('../src/app/[lang]/page.tsx', import.meta.url), 'utf8');
const reel = await readFile(new URL('../src/components/HeroReel.tsx', import.meta.url), 'utf8');

test('Monolith 03D festival content enforces 3-day MiEventos passes and avoids flat $100/$150/$200 pricing', () => {
  assert.equal(festival.festivalStartDate, '2027-02-18');
  assert.equal(festival.festivalEndDate, '2027-02-20');
  assert.equal(festival.ticketProvider, 'MiEventos');
  assert.deepEqual(ticketTiers.map(t => t.baseUsd), [93, 141, 188]);
  assert.deepEqual(ticketTiers.map(t => t.totalUsd), ['99.15', '149.55', '198.90']);
  const serialized = JSON.stringify({ copy, ticketTiers });
  for (const forbidden of [/\$100\b/, /\$150\b/, /\$200\b/, /single[- ]day/i, /single[- ]night/i]) {
    assert.doesNotMatch(serialized, forbidden);
  }
});

test('Monolith 03D roster, 4-element schedule, and hero reel stay complete and ordered (artists above venues)', () => {
  assert.equal(heroSlides.length, 5);
  assert.deepEqual(headliners.map(a => a.name), ['Luis Radio', 'Topper', 'TripTease']);
  assert.equal(localArtists.length, 5);
  assert.deepEqual(scheduleRows.map(r => r.element), ['agua', 'tierra', 'fuego', 'aire']);
  assert(page.indexOf('id="lineup"') < page.indexOf('id="schedule"'));
  assert(page.indexOf('id="schedule"') < page.indexOf('id="tickets"'));
  assert.match(reel, /prefers-reduced-motion: reduce/);
});

test('server snapshots remain JSON-serializable before and after release', () => {
  const deadline = Date.parse(festival.announcementAt);
  for (const now of [deadline - 1000, deadline, deadline + 1000]) {
    const snapshot = countdownValues(festival.announcementAt, now);
    assert.deepEqual(JSON.parse(JSON.stringify(snapshot)), snapshot);
    if (now >= deadline) assert.equal(snapshot, null);
    else assert.deepEqual(snapshot, ['00', '00', '00', '01']);
  }
});
