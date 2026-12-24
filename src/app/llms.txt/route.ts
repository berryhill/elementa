import { NextResponse } from 'next/server';
import { getSiteConfig } from '@/lib/site';
import { buildLlmsTxt } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

export function GET() {
  const { origin } = getSiteConfig();
  const resolvedOrigin = origin || 'https://elementafestival.com';
  return new NextResponse(buildLlmsTxt(resolvedOrigin), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
