import { NextResponse } from 'next/server';
import { getSiteConfig } from '@/lib/site';
import { buildEventFeed } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

export function GET() {
  const { origin } = getSiteConfig();
  const resolvedOrigin = origin || 'https://elementafestival.com';
  return NextResponse.json(buildEventFeed(resolvedOrigin), {
    status: 200,
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
