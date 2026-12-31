import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  copy,
  faqItems,
  festival,
  headliners,
  isLocale,
  localArtists,
  scheduleRows,
} from '@/content/festival';
import { getSiteConfig, serializeJsonLd } from '@/lib/site';
import { localizedMetadata, supportedLocales } from '@/lib/localization';
import { buildLandingJsonLd } from '@/lib/structured-data';
import ElementMark from '@/components/ElementMark';
import HeroReel from '@/components/HeroReel';
import TicketBoxOffice from '@/components/TicketBoxOffice';
import Signup from '@/components/Signup';

export const dynamicParams = false;
export function generateStaticParams() { return supportedLocales.map(lang=>({lang})); }

export async function generateMetadata({params}:{params:Promise<{lang:string}>}):Promise<Metadata> {
  const {lang} = await params; if (!isLocale(lang)) notFound();
  const t = copy[lang], {origin, indexable} = getSiteConfig();
  const title = `${festival.officialName} ${festival.editionName} | ${t.location}`;
  return localizedMetadata({lang, title, description: t.description, origin, indexable});
}

export default async function Landing({params}:{params:Promise<{lang:string}>}) {
  const {lang} = await params; if (!isLocale(lang)) notFound();
  const t = copy[lang], {origin, indexable} = getSiteConfig();
  const checkoutUrl = process.env.NEXT_PUBLIC_MIEVENTOS_URL || festival.ticketUrl || undefined;
  const ticketLinkProps = checkoutUrl
    ? { href: checkoutUrl, target: '_blank' as const, rel: 'noopener noreferrer' }
    : { href: '#tickets' };
  const otherLang = lang === 'es' ? 'en' : 'es';

  return (
    <div className="monolith-page">
      <link rel="alternate" type="text/markdown" href="/llms.txt" title="ELEMENTA ORIGINS 2027 — Event Guide" />
      <div className="m-el-hairline" aria-hidden="true">
        <span className="ag" />
        <span className="ti" />
        <span className="fu" />
        <span className="ai" />
      </div>

      <header className="m-header">
        <a className="m-brand-link" href={`/${lang}`} aria-label={`${festival.officialName} ${festival.editionName}`}>
          <img className="m-brand-emblem" src="/assets/elementa-emblem-white.png" width={256} height={256} alt="" aria-hidden="true" />
          <img id="logo" className="wm" src="/assets/elementa-wordmark.png" width={1200} height={110} alt="ELEMENTA" />
        </a>
        <span className="m-coords">{festival.coordinates} · PLAYA VENAO</span>
        <div className="m-header-right">
          <nav className="m-nav" aria-label={t.primaryNavLabel}>
            <a href="#lineup">{t.navLineup}</a>
            <a href="#schedule">{t.navSchedule}</a>
            <a href="#tickets">{t.navPasses}</a>
            <a href="#info">{t.navInfo}</a>
          </nav>
          <nav className="languages" aria-label={t.language}>
            <a id="es" href="/es" lang="es" hrefLang="es" aria-current={lang==='es'?'page':undefined}>ES</a>
            <span aria-hidden="true">/</span>
            <a id="en" href="/en" lang="en" hrefLang="en" aria-current={lang==='en'?'page':undefined}>EN</a>
          </nav>
          <a className="m-cta sm" {...ticketLinkProps}>{t.buyTickets}</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="m-hero" id="top" aria-labelledby="hero-heading">
          <HeroReel lang={lang} />
          <div className="m-hero-inner">
            <p className="m-kicker" id="festival-dates">{t.heroKicker}</p>
            <h1 id="hero-heading" className="m-h1">
              {t.heroLines[0]}{' '}
              <br />
              {t.heroLines[1]}{' '}
              <br />
              {t.heroLines[2]}
            </h1>
            <div className="m-hero-foot">
              <div>
                <div className="m-meta-lbl">{t.metaLineupLabel}</div>
                <div className="m-meta-val">{t.metaLineupValue}</div>
              </div>
              <div>
                <div className="m-meta-lbl">{t.metaVenuesLabel}</div>
                <div className="m-meta-val">{t.metaVenuesValue}</div>
              </div>
              <div>
                <div className="m-meta-lbl">{t.metaPassesLabel}</div>
                <div className="m-meta-val">{t.metaPassesValue}</div>
              </div>
              <a className="m-cta" {...ticketLinkProps}>{t.buyTicketsArrow}</a>
            </div>
          </div>
        </section>

        <section className="m-sec" id="lineup" aria-labelledby="lineup-heading">
          <div className="m-sec-head">
            <div>
              <p className="m-kicker m-kicker-tight">{t.rosterKicker}</p>
              <h2 id="lineup-heading">{t.rosterHeading}</h2>
            </div>
            <p>{t.rosterIntro}</p>
          </div>

          <div className="m-head-gallery">
            {headliners.map(artist => (
              <article key={artist.id} className="m-art">
                <div className="m-art-frame">
                  <img src={artist.image} alt={artist.name} width={640} height={746} />
                </div>
                <div className="sub">{artist.origin[lang]}</div>
                <h3>{artist.name}</h3>
                <p>{artist.bio[lang]}</p>
              </article>
            ))}
          </div>

          <div className="m-locals-row">
            {localArtists.map(artist => (
              <div key={artist.id} className="m-loc-item">
                <img src={artist.image} alt={artist.name} width={400} height={400} />
                <strong>{artist.name}</strong>
                <span>{artist.origin[lang]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="m-sec m-sec-compact" id="schedule" aria-labelledby="schedule-heading">
          <h2 id="schedule-heading" className="m-kicker m-kicker-h2">{t.scheduleKicker}</h2>
          <div className="m-matrix">
            {scheduleRows.map(row => (
              <div key={row.id} className={`m-m-row ${row.element}`}>
                <div className="date">
                  <span className="m-el-badge" aria-hidden="true">
                    <ElementMark element={row.element} />
                  </span>
                  <span>{row.elementLabel[lang]}</span>
                </div>
                <div className="venue">{row.venue}</div>
                <div className="hrs">{row.setting[lang]}</div>
                <div className="acts">{row.keywords[lang]}</div>
                <img src={row.image} alt={row.imageAlt[lang]} width={400} height={156} />
              </div>
            ))}
          </div>
        </section>

        <section className="m-sec m-sec-compact" id="tickets" aria-labelledby="tickets-heading">
          <h2 id="tickets-heading" className="m-kicker m-kicker-h2">{t.ticketsKicker}</h2>
          <TicketBoxOffice lang={lang} checkoutUrl={checkoutUrl} />
          <div className="m-updates-band">
            <div>
              <p className="m-updates-lbl">{t.updatesTitle}</p>
              <p className="m-updates-copy">{t.updatesBody}</p>
            </div>
            <Signup lang={lang} />
          </div>
        </section>

        <section className="m-sec m-sec-compact" id="info" aria-labelledby="info-heading">
          <h2 id="info-heading" className="m-kicker m-kicker-h2">{t.faqKicker}</h2>
          <dl className="m-faq-grid">
            {faqItems.map(item => (
              <div key={item.id} className="m-faq-item">
                <dt>{item.question[lang]}</dt>
                <dd>{item.answer[lang]}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="m-footer">
        <div className="m-el-hairline" aria-hidden="true">
          <span className="ag" />
          <span className="ti" />
          <span className="fu" />
          <span className="ai" />
        </div>
        <div className="m-f-grid">
          <div>
            <div className="m-footer-brand">
              <img className="m-brand-emblem" src="/assets/elementa-emblem-white.png" width={256} height={256} alt="" aria-hidden="true" />
              <div className="m-footer-lockup">
                <img className="wm" src="/assets/elementa-wordmark.png" width={1200} height={110} alt="ELEMENTA" />
                <span className="m-footer-edition">{festival.editionName}</span>
              </div>
            </div>
            <p>
              {t.footerSummaryLine1}
              <br />
              {t.footerSummaryLine2}
            </p>
            <a className="m-cta sm" {...ticketLinkProps}>{t.buyTicketsArrow}</a>
          </div>
          <div className="m-f-col">
            <h3>{t.footerIndexTitle}</h3>
            <ul>
              <li><a href="#lineup">{t.navLineup}</a></li>
              <li><a href="#schedule">{t.navSchedule}</a></li>
              <li><a href="#tickets">{t.navPasses}</a></li>
              <li><a href="#info">{t.navInfo}</a></li>
              <li><a href={`/${otherLang}`}>{t.footerLocaleSwitch}</a></li>
            </ul>
          </div>
          <div className="m-f-col">
            <h3>{t.footerVenuesTitle}</h3>
            <ul>
              <li><a href="#schedule">WAO Beach · Agua</a></li>
              <li><a href="#schedule">WAO Jungle · Tierra</a></li>
              <li><a href="#schedule">Cuckoo’s Nest · Fuego &amp; Aire</a></li>
            </ul>
          </div>
          <div className="m-f-col">
            <h3>{t.footerAccessTitle}</h3>
            <ul>
              <li><a {...ticketLinkProps}>{checkoutUrl ? `${festival.ticketProvider} ↗` : festival.ticketProvider}</a></li>
              <li><a href={`/${lang}/credits`}>{t.footerCredits}</a></li>
            </ul>
          </div>
        </div>
        <div className="m-f-bot">
          <span>{t.footerLegalLeft}</span>
          <span>{t.footerLegalRight}</span>
        </div>
      </footer>

      {indexable && origin && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(buildLandingJsonLd(lang, origin))}}/>}
    </div>
  );
}
