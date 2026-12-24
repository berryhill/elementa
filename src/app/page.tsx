import type { Metadata } from 'next';
import { copy, festival } from '@/content/festival';
import { defaultLocale, localizedMetadata } from '@/lib/localization';
import { getSiteConfig } from '@/lib/site';
import Landing from './[lang]/page';

export async function generateMetadata(): Promise<Metadata> {
  const lang = defaultLocale;
  const t = copy[lang];
  const { origin, indexable } = getSiteConfig();
  const title = `${festival.officialName} ${festival.editionName} | ${t.location}`;
  return localizedMetadata({
    lang,
    title,
    description: t.description,
    origin,
    indexable,
    sharePath: '',
  });
}

export default async function Home() {
  return <Landing params={Promise.resolve({ lang: defaultLocale })} />;
}
