import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { faqItems, festival, headliners, localArtists, scheduleRows, ticketTiers } from '../src/content/festival.ts';
import { serializeJsonLd } from '../src/lib/site.ts';

async function loadStructuredData() {
  const source = await readFile(new URL('../src/lib/structured-data.ts', import.meta.url), 'utf8');
  const javascript = stripTypeScriptTypes(source)
    .replace(/(['"])@\/content\/festival\1/g, JSON.stringify(new URL('../src/content/festival.ts', import.meta.url).href))
    .replace(/(['"])@\/lib\/localization\1/g, JSON.stringify(new URL('../src/lib/localization.ts', import.meta.url).href));
  return import(`data:text/javascript,${encodeURIComponent(javascript)}`);
}

const { buildLandingJsonLd, buildEventFeed, buildLlmsTxt } = await loadStructuredData();
const ORIGIN = 'https://elementafestival.com';
const FORBIDDEN = [/\$100\b/, /\$150\b/, /\$200\b/, /single[- ]day/i, /single[- ]night/i];

test('buildLandingJsonLd emits valid WebSite, Organization, Festival/MusicEvent and FAQPage graph for both locales', () => {
  for (const lang of ['es', 'en']) {
    const graphDoc = buildLandingJsonLd(lang, ORIGIN);
    assert.equal(graphDoc['@context'], 'https://schema.org');
    const serialized = serializeJsonLd(graphDoc);
    assert(!serialized.includes('<'));
    assert.deepEqual(JSON.parse(serialized), graphDoc);
    for (const pattern of FORBIDDEN) assert.doesNotMatch(serialized, pattern, `${lang} JSON-LD`);

    const nodes = graphDoc['@graph'];
    const website = nodes.find(n => n['@type'] === 'WebSite');
    const org = nodes.find(n => n['@type'] === 'Organization');
    const event = nodes.find(n => Array.isArray(n['@type']) && n['@type'].includes('MusicEvent'));
    const faq = nodes.find(n => n['@type'] === 'FAQPage');

    assert.equal(website.url, ORIGIN);
    assert.equal(org.name, festival.organizer);
    assert.equal(event.startDate, '2027-02-18');
    assert.equal(event.endDate, '2027-02-20');
    assert.equal(event.inLanguage, lang);
    assert.equal(event.typicalAgeRange, '18+');
    assert.equal(event.location.geo.latitude, 7.432778);
    assert.equal(event.location.geo.longitude, -80.193056);
    assert.equal(event.performer.length, headliners.length + localArtists.length);
    assert.equal(event.offers.length, ticketTiers.length);
    assert.deepEqual(event.offers.map(o => o.price), ['93.00', '141.00', '188.00']);
    assert.equal(event.offers[0].availability, 'https://schema.org/InStock');
    assert.equal(event.offers[0].url, festival.ticketUrl);
    assert.equal(event.offers[1].availability, 'https://schema.org/PreOrder');
    assert.equal(event.offers[2].availability, 'https://schema.org/PreOrder');

    assert.equal(faq.inLanguage, lang);
    assert.equal(faq.mainEntity.length, faqItems.length);
    for (let i = 0; i < faqItems.length; i++) {
      assert.equal(faq.mainEntity[i].name, faqItems[i].question[lang]);
      assert.equal(faq.mainEntity[i].acceptedAnswer.text, faqItems[i].answer[lang]);
    }
  }
});

test('buildEventFeed emits structured agent-readable event JSON matching canonical festival facts', () => {
  const feed = buildEventFeed(ORIGIN);
  const serialized = JSON.stringify(feed);
  for (const pattern of FORBIDDEN) assert.doesNotMatch(serialized, pattern);
  assert.equal(feed.schemaVersion, '1.0');
  assert.equal(feed.event.startDate, '2027-02-18');
  assert.equal(feed.event.endDate, '2027-02-20');
  assert.equal(feed.event.ticketUrl, festival.ticketUrl);
  assert.equal(feed.event.urls.llmsTxt, `${ORIGIN}/llms.txt`);
  assert.equal(feed.lineup.setTimesAnnounced, false);
  assert.equal(feed.lineup.headliners.length, headliners.length);
  assert.equal(feed.lineup.localFavorites.length, localArtists.length);
  assert.equal(feed.venuesAndElements.length, scheduleRows.length);
  assert.deepEqual(feed.passes.tiers.map(t => t.baseUsd), [93, 141, 188]);
  assert.deepEqual(feed.passes.tiers.map(t => t.totalUsd), [99.15, 149.55, 198.9]);
  assert.equal(feed.passes.tiers[0].checkoutUrl, festival.ticketUrl);
  assert.equal(feed.passes.tiers[1].checkoutUrl, null);
  assert.equal(feed.passes.tiers[2].checkoutUrl, null);
  assert.equal(feed.faq.length, faqItems.length);
});

test('buildLlmsTxt emits concise markdown summary with verified facts and no forbidden pricing claims', () => {
  const md = buildLlmsTxt(ORIGIN);
  assert.match(md, /^# ELEMENTA ORIGINS 2027/m);
  assert.match(md, /https:\/\/elementafestival\.com\/es/);
  assert.match(md, /https:\/\/elementafestival\.com\/en/);
  assert.match(md, /https:\/\/elementafestival\.com\/event\.json/);
  assert.match(md, /https:\/\/www\.mieventos\.com\/event-detail\/elementaorigins2027/);
  for (const artist of [...headliners, ...localArtists]) {
    assert(md.includes(artist.name), `missing artist ${artist.name}`);
  }
  for (const price of ['$93.00', '$99.15', '$141.00', '$149.55', '$188.00', '$198.90']) {
    assert(md.includes(price), `missing price ${price}`);
  }
  for (const pattern of FORBIDDEN) assert.doesNotMatch(md, pattern);
});

test('metadata and agent endpoints force request-time rendering so container runtime env vars apply', async () => {
  for (const rel of [
    '../src/app/robots.ts',
    '../src/app/sitemap.ts',
    '../src/app/llms.txt/route.ts',
    '../src/app/event.json/route.ts',
  ]) {
    const source = await readFile(new URL(rel, import.meta.url), 'utf8');
    assert.match(source, /export const dynamic\s*=\s*['"]force-dynamic['"]/, rel);
  }
});
