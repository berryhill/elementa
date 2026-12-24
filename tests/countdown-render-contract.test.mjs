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
  assert.equal(festival.ticketUrl, 'https://www.mieventos.com/event-detail/elementaorigins2027');
  assert.equal(festival.ticketStatus, 'on-sale');
  assert.match(page, /festival\.ticketUrl/);
  assert.deepEqual(ticketTiers.map(t => t.status), ['available', 'upcoming', 'upcoming']);
  assert.deepEqual(ticketTiers.map(t => t.baseUsd), [93, 141, 188]);
  assert.deepEqual(ticketTiers.map(t => t.totalUsd), ['99.15', '149.55', '198.90']);
  const serialized = JSON.stringify({ copy, ticketTiers });
  for (const forbidden of [/\$100\b/, /\$150\b/, /\$200\b/, /single[- ]day/i, /single[- ]night/i]) {
    assert.doesNotMatch(serialized, forbidden);
  }
});

test('Monolith 03D roster, 4-element venues, and hero reel omit per-artist set times, dates, and stage assignments', () => {
  assert.equal(heroSlides.length, 5);
  assert.deepEqual(headliners.map(a => a.name), ['Luis Radio', 'Topper', 'TripTease']);
  assert.equal(localArtists.length, 5);
  assert.deepEqual(scheduleRows.map(r => r.element), ['agua', 'tierra', 'fuego', 'aire']);
  assert(page.indexOf('id="lineup"') < page.indexOf('id="schedule"'));
  assert(page.indexOf('id="schedule"') < page.indexOf('id="tickets"'));
  assert.match(reel, /prefers-reduced-motion: reduce/);

  const artistText = JSON.stringify({ headliners, localArtists });
  const scheduleText = JSON.stringify(scheduleRows);
  for (const forbidden of [/\b(?:16:00|19:00|21:00|01:00|03:00|07:00)\b/, /\b(?:THU|FRI|SAT|JUE|VIE|SÁB)\s*(?:18|19|20)\b/i]) {
    assert.doesNotMatch(artistText, forbidden);
    assert.doesNotMatch(scheduleText, forbidden);
  }
  for (const artist of [...headliners, ...localArtists]) {
    assert.doesNotMatch(scheduleText, new RegExp(artist.name.replace('.', '\\.'), 'i'));
  }
  for (const stage of [/WAO Beach/i, /WAO Jungle/i, /Cuckoo/i, /\bAgua\b/i, /\bTierra\b/i, /\bFuego\b/i, /\bAire\b/i]) {
    assert.doesNotMatch(artistText, stage);
  }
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
