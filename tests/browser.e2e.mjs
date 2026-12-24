import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
process.env.PLAYWRIGHT_BROWSERS_PATH ||= resolve('node_modules/.cache/ms-playwright');
const { chromium, expect } = await import('@playwright/test');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3107';
const output = resolve('docs/verification');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}),
});
// Keep synthetic UI checks local: do not load analytics or send QA pageviews.
async function newLocalContext(options = {}) {
  const context = await browser.newContext(options);
  await context.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin
    ? route.continue() : route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
  return context;
}
const results = [];
async function check(name, fn) { await fn(); results.push(name); console.log('PASS', name); }
try {
  for (const lang of ['es', 'en']) {
    for (const [width, height] of [[1440, 1000], [390, 844], [320, 568], [844, 390]]) {
      await check(`${lang} ${width}x${height}: Monolith 03D layout, assets, pricing, dialogs, navigation`, async () => {
        const context = await newLocalContext({ viewport: { width, height } });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
        assert.equal((await page.goto(`${base}/${lang}`, { waitUntil: 'networkidle' })).status(), 200);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.match(await page.title(), /ELEMENTA.*ORIGINS/);
        assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
        assert.equal(await page.locator('link[rel=canonical]').count(), 0);
        assert.equal(await page.locator('video').count(), 0);
        assert(await page.locator('#festival-dates').isVisible());
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        assert.equal(
          await page.locator('img').evaluateAll(imgs => imgs.length >= 16 && imgs.every(i => i.complete && i.naturalWidth > 0)),
          true
        );

        // Artists strictly above venues, and flush 3-column headliners on desktop/tablet
        const layout = await page.evaluate(() => {
          const lineup = document.getElementById('lineup').getBoundingClientRect();
          const schedule = document.getElementById('schedule').getBoundingClientRect();
          const tickets = document.getElementById('tickets').getBoundingClientRect();
          const arts = [...document.querySelectorAll('.m-art')].map(el => Math.round(el.getBoundingClientRect().top));
          const bodyText = document.body.innerText;
          return {
            artistsAboveVenues: lineup.top < schedule.top,
            venuesAboveTickets: schedule.top < tickets.top,
            artTops: arts,
            has93: bodyText.includes('$93'),
            has141: bodyText.includes('$141'),
            has188: bodyText.includes('$188'),
            hasFlatPrice: /\$100\b|\$150\b|\$200\b/.test(bodyText),
          };
        });
        assert.equal(layout.artistsAboveVenues, true);
        assert.equal(layout.venuesAboveTickets, true);
        assert.equal(layout.has93 && layout.has141 && layout.has188, true);
        assert.equal(layout.hasFlatPrice, false);
        if (width >= 844) {
          assert.equal(layout.artTops.length, 3);
          assert(Math.abs(layout.artTops[0] - layout.artTops[1]) <= 1);
          assert(Math.abs(layout.artTops[1] - layout.artTops[2]) <= 1);
        }

        await page.screenshot({ path: `${output}/${lang}-${width}x${height}.png`, fullPage: true });

        // Outbound MiEventos links in header, hero, Tier 1, and footer
        const expectedTicketUrl = 'https://www.mieventos.com/event-detail/elementaorigins2027';
        for (const selector of [
          '.m-header a.m-cta',
          '.m-hero-foot a.m-cta',
          '#tickets [data-tier="tier-1"] a.m-cta',
          '.m-footer a.m-cta',
          '.m-f-col a[href*="mieventos.com"]',
        ]) {
          const link = page.locator(selector).first();
          assert.equal(await link.getAttribute('href'), expectedTicketUrl, selector);
          assert.equal(await link.getAttribute('target'), '_blank', selector);
          assert.equal(await link.getAttribute('rel'), 'noopener noreferrer', selector);
        }

        // Tier 1 CTA is active electric red-orange; Tiers 2 & 3 CTAs are disabled and greyed out
        const tier1Bg = await page.locator('#tickets [data-tier="tier-1"] a.m-cta').evaluate(el => getComputedStyle(el).backgroundColor);
        assert.equal(tier1Bg, 'rgb(255, 54, 25)');
        for (const tierId of ['tier-2', 'tier-3']) {
          const disabledCta = page.locator(`#tickets [data-tier="${tierId}"] button.m-cta`);
          assert.equal(await disabledCta.count(), 1, tierId);
          assert.equal(await disabledCta.isDisabled(), true, tierId);
          assert.equal(await page.locator(`#tickets [data-tier="${tierId}"] a.m-cta`).count(), 0, tierId);
          const bg = await disabledCta.evaluate(el => getComputedStyle(el).backgroundColor);
          assert.notEqual(bg, 'rgb(255, 54, 25)', tierId);
        }

        // Mailing list signup flow
        await page.locator('#email-open').click();
        assert.equal(await page.locator('#email-address').evaluate(e => e === document.activeElement), true);
        await page.locator('.email-submit').click();
        assert.equal(await page.locator('#email-address').evaluate(e => e.validity.valueMissing), true);
        await page.locator('#email-address').fill('not-an-email');
        assert.equal(await page.locator('#email-address').evaluate(e => e.validity.typeMismatch), true);
        await page.locator('#email-address').fill('elementa-qa@example.invalid');
        await page.locator('.email-submit').click();
        assert.equal(await page.locator('input[type=checkbox]').evaluate(e => e.validity.valueMissing), true);
        await page.locator('input[type=checkbox]').check();
        const requests = [];
        await page.route('**/api/signup', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) }));
        page.on('request', r => { if (['fetch', 'xhr'].includes(r.resourceType())) requests.push(r.url()); });
        await page.locator('.email-submit').click();
        await expect(page.locator('.email-success #email-title')).toContainText(
          lang === 'es' ? 'Te hemos añadido a nuestra lista de correo' : 'You have been added to our mailing list'
        );
        assert.deepEqual(requests, [base + '/api/signup']);
        assert.equal(await page.locator('#email-dialog form').count(), 0);
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#email-dialog').evaluate(e => e.open), false);
        assert.equal(await page.locator('#email-open').evaluate(e => e === document.activeElement), true);

        // Credits and locale switching
        await page.goto(`${base}/${lang}/credits`);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.match(await page.locator('main').innerText(), /CC BY-SA 3.0/);
        await page.locator(`main a[href="/${lang}"]`).click();
        await page.locator(lang === 'es' ? '#en' : '#es').click();
        assert.equal(await page.locator('html').getAttribute('lang'), lang === 'es' ? 'en' : 'es');
        assert.deepEqual(errors, []);
        await context.close();
      });
    }
  }

  await check('reduced motion freezes hero reel auto-advance', async () => {
    const context = await newLocalContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${base}/en`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.m-reel-idx button.on').innerText(), '01');
    await page.waitForTimeout(5200);
    assert.equal(await page.locator('.m-reel-idx button.on').innerText(), '01');
    await context.close();
  });

  await check('no-JavaScript pages and 404 recovery are server-rendered', async () => {
    const context = await newLocalContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const lang of ['es', 'en']) {
      await page.goto(`${base}/${lang}`);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert(await page.locator('#festival-dates').isVisible());
      assert(await page.locator('h1').isVisible());
      assert.equal(await page.locator('#email-open').isDisabled(), true);
    }
    for (const path of ['/fr', '/fr/credits', '/ES', '/404', '/en/missing']) {
      const response = await page.goto(base + path);
      assert.equal(response.status(), 404, path);
      assert.match(await page.title(), /404/);
      assert.equal(await page.locator('main a[href="/es"]').count(), 1, path);
      assert(await page.locator('html').getAttribute('lang'));
    }
    await context.close();
  });

  await check('HTTP root, metadata endpoints, design assets and preview isolation', async () => {
    const root = await fetch(base, { redirect: 'manual', headers: { 'user-agent': 'WhatsApp/2.24.7.81 A' } });
    assert.equal(root.status, 200);
    const rootHtml = await root.text();
    assert.match(rootHtml, /<html lang="es"/);
    assert.match(rootHtml, /<title>ELEMENTA ORIGINS 2027/);
    assert.doesNotMatch(rootHtml, /404 — Página no encontrada/);
    assert.match(rootHtml, /property="og:image" content="https:\/\/elementafestival\.com\/assets\/elementa-social-es-v2\.jpg"/);
    assert.match(rootHtml, /property="og:image:secure_url" content="https:\/\/elementafestival\.com\/assets\/elementa-social-es-v2\.jpg"/);
    assert.match(rootHtml, /property="og:url" content="https:\/\/elementafestival\.com"/);
    for (const asset of [
      'playa-venao.webp',
      'party-jungle.webp',
      'party-sunset.webp',
      'venao-hilltop-sunset.webp',
      'tiki-twilight.webp',
      'elementa-emblem.png',
      'elementa-wordmark.png',
      'artists/luis-radio.webp',
      'artists/topper.webp',
      'artists/triptease.webp',
    ]) {
      assert.equal((await fetch(`${base}/assets/${asset}`)).status, 200, asset);
    }
    assert.match(await (await fetch(base + '/robots.txt')).text(), /Allow: \//);
    assert.doesNotMatch(await (await fetch(base + '/sitemap.xml')).text(), /<loc>/);
    for (const lang of ['es', 'en']) {
      for (const userAgent of ['Mozilla/5.0', 'Googlebot', 'facebookexternalhit/1.1']) {
        const res = await fetch(`${base}/${lang}`, {
          headers: { 'user-agent': userAgent, 'x-elementa-locale': lang === 'es' ? 'en' : 'es' },
        });
        const html = await res.text();
        assert.equal(res.status, 200);
        assert.match(html, new RegExp(`<html lang="${lang}"`));
        assert.match(html, /noindex/);
        assert.match(html, /name="description"/);
        assert.match(html, /property="og:title"/);
        assert.doesNotMatch(html, /application\/ld\+json|rel="canonical"/);
      }
    }
  });

  await writeFile(
    `${output}/browser-results.json`,
    JSON.stringify({ base, passed: results.length, checks: results, signup: 'API success mocked; no live MongoDB persistence verified.' }, null, 2) + '\n'
  );
} finally {
  await browser.close();
}
