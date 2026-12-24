import {
  copy,
  faqItems,
  festival,
  festivalGeo,
  headliners,
  localArtists,
  scheduleRows,
  ticketTiers,
  type Locale,
} from '@/content/festival';
import { supportedLocales } from '@/lib/localization';

export function buildLandingJsonLd(lang: Locale, origin: string) {
  const t = copy[lang];
  const eventUrl = `${origin}/${lang}`;

  const offers = ticketTiers.map((tier) => ({
    '@type': 'Offer',
    name: tier.name[lang],
    description: tier.summary[lang],
    price: tier.baseUsd.toFixed(2),
    priceCurrency: 'USD',
    availability:
      tier.status === 'available'
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
    url: festival.ticketUrl || eventUrl,
    validFrom: festival.announcementAt,
  }));

  const performers = [
    ...headliners.map((artist) => ({
      '@type': artist.id === 'triptease' ? 'MusicGroup' : 'Person',
      name: artist.name,
      description: `${artist.origin[lang]} — ${artist.bio[lang]}`,
      image: `${origin}${artist.image}`,
    })),
    ...localArtists.map((artist) => ({
      '@type': 'Person',
      name: artist.name,
      description: artist.origin[lang],
      image: `${origin}${artist.image}`,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: festival.officialName,
        url: origin,
        inLanguage: supportedLocales,
      },
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: festival.organizer,
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/assets/elementa-emblem.png`,
        },
      },
      {
        '@type': ['Festival', 'MusicEvent'],
        '@id': `${eventUrl}#event`,
        name: `${festival.officialName} ${festival.editionName}`,
        alternateName: 'ELEMENTA ORIGINS',
        description: t.description,
        url: eventUrl,
        inLanguage: lang,
        startDate: festival.festivalStartDate,
        endDate: festival.festivalEndDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        typicalAgeRange: '18+',
        image: [
          `${origin}/assets/elementa-social-${lang}-v2.jpg`,
          `${origin}/assets/venao-hilltop-sunset.webp`,
          `${origin}/assets/party-jungle.webp`,
        ],
        location: {
          '@type': 'Place',
          name: 'Playa Venao (WAO Beach, WAO Jungle & Cuckoo’s Nest)',
          address: {
            '@type': 'PostalAddress',
            addressLocality: `${festivalGeo.locality}, ${festivalGeo.district}`,
            addressRegion: festivalGeo.region,
            addressCountry: festivalGeo.country,
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: festivalGeo.latitude,
            longitude: festivalGeo.longitude,
          },
        },
        organizer: { '@id': `${origin}/#organization` },
        performer: performers,
        offers,
      },
      {
        '@type': 'FAQPage',
        '@id': `${eventUrl}#faq`,
        inLanguage: lang,
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer[lang],
          },
        })),
      },
    ],
  };
}

export function buildEventFeed(origin: string) {
  return {
    schemaVersion: '1.0',
    event: {
      name: `${festival.officialName} ${festival.editionName}`,
      officialName: festival.officialName,
      edition: festival.editionName,
      startDate: festival.festivalStartDate,
      endDate: festival.festivalEndDate,
      timeZone: festival.announcementTimeZone,
      ageRestriction: '18+',
      status: 'scheduled',
      ticketStatus: festival.ticketStatus,
      ticketProvider: festival.ticketProvider,
      ticketUrl: festival.ticketUrl,
      urls: {
        canonical: `${origin}/es`,
        es: `${origin}/es`,
        en: `${origin}/en`,
        llmsTxt: `${origin}/llms.txt`,
      },
      location: {
        name: festival.venue,
        coordinatesText: festival.coordinates,
        ...festivalGeo,
      },
    },
    lineup: {
      setTimesAnnounced: false,
      headliners: headliners.map((h) => ({
        id: h.id,
        name: h.name,
        origin: h.origin,
        bio: h.bio,
        image: `${origin}${h.image}`,
      })),
      localFavorites: localArtists.map((a) => ({
        id: a.id,
        name: a.name,
        origin: a.origin,
        image: `${origin}${a.image}`,
      })),
    },
    venuesAndElements: scheduleRows.map((row) => ({
      id: row.id,
      element: row.element,
      label: row.elementLabel,
      venue: row.venue,
      setting: row.setting,
      keywords: row.keywords,
      image: `${origin}${row.image}`,
    })),
    passes: {
      currency: 'USD',
      passType: '3-day-full-festival-only',
      tiers: ticketTiers.map((t) => ({
        id: t.id,
        status: t.status,
        name: t.name,
        baseUsd: t.baseUsd,
        serviceFeeUsd: Number(t.feeUsd),
        totalUsd: Number(t.totalUsd),
        summary: t.summary,
        checkoutUrl: t.status === 'available' ? festival.ticketUrl : null,
      })),
    },
    faq: faqItems.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.answer,
    })),
  };
}

export function buildLlmsTxt(origin: string) {
  const headlinerLines = headliners
    .map((h) => `- **${h.name}** (${h.origin.en}): ${h.bio.en}`)
    .join('\n');
  const localLines = localArtists.map((a) => a.name).join(', ');
  const venueLines = scheduleRows
    .map((r) => `- **${r.elementLabel.en} — ${r.venue}** (${r.setting.en}): ${r.keywords.en}`)
    .join('\n');
  const tierLines = ticketTiers
    .map(
      (t) =>
        `- **${t.name.en}** (${t.status === 'available' ? 'ON SALE NOW' : 'UPCOMING'}): $${t.baseUsd.toFixed(2)} USD + $${t.feeUsd} MiEventos fee = **$${t.totalUsd} USD total** — ${t.summary.en}`
    )
    .join('\n');
  const faqLines = faqItems
    .map((f) => `### ${f.question.en}\n${f.answer.en}`)
    .join('\n\n');

  return `# ELEMENTA ORIGINS 2027

> An electronic music festival rooted in Playa Venao, Panama. Three nights, three venues, four elemental parties (Agua, Tierra, Fuego, Aire). February 18–20, 2027. Strictly 18+.

## Canonical Links
- Spanish (Default): ${origin}/es
- English: ${origin}/en
- Structured Event JSON: ${origin}/event.json
- Official Tickets (MiEventos): ${festival.ticketUrl}

## Key Facts
- **Event:** ${festival.officialName} ${festival.editionName}
- **Dates:** February 18–20, 2027 (${festival.festivalStartDate} to ${festival.festivalEndDate}, ${festival.announcementTimeZone})
- **Location:** Playa Venao, Pedasí, Los Santos, Panama (${festival.coordinates} / ${festivalGeo.latitude}, ${festivalGeo.longitude})
- **Format:** 3 nights, 3 venues, 4 elemental parties
- **Age Policy:** 18+ with valid government ID
- **Ticket Provider:** ${festival.ticketProvider} (${festival.ticketUrl})

## Confirmed Lineup (Set Times & Stage Assignments TBA)
### International Headliners
${headlinerLines}

### Panama Favorites
- ${localLines}

## Venues & Four Elements
${venueLines}

## Passes & Pricing (3-Day Full Passes Only · USD)
${tierLines}

## Frequently Asked Questions
${faqLines}
`;
}
