import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { JetBrains_Mono, Space_Grotesk, Syne } from 'next/font/google';
import { isLocale } from '@/content/festival';
import { defaultLocale, localeHeader } from '@/lib/localization';
import { getSiteConfig } from '@/lib/site';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

// Valid pages override this title. Unmatched routes and rejected locales inherit
// a useful server-rendered error title without client-side document mutations.
export const metadata: Metadata = {title:'ELEMENTA | 404 — Página no encontrada · Page not found',robots:{index:false,follow:false},icons:{icon:'/assets/elementa-emblem.png'}};
export const viewport: Viewport = {width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#060606'};

export default async function RootLayout({children}:{children:ReactNode}) {
 getSiteConfig(); // Fail closed on every document, including credits and errors.
 // Request-time SSR is intentional: no client effect or child-param assumption.
 const candidate=(await headers()).get(localeHeader);
 const lang=candidate&&isLocale(candidate)?candidate:defaultLocale;
 // Browser extensions can add root attributes (e.g. analytics opt-out) before
 // hydration. Preserve those user-owned markers and tolerate root-only drift;
 // descendant hydration diagnostics remain enabled. Locale stays server-owned.
 return <html lang={lang} suppressHydrationWarning><body className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`} data-phase="rest">{children}<GoogleAnalytics /></body></html>;
}
