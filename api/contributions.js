import { calendar } from './_calendar.js';

/** Vercel keeps each answer for ten minutes, so GitHub gets a handful of requests however busy the site is. */
export async function GET() {
  try {
    return Response.json(await calendar('Rabah-boucenna'), {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400' },
    });
  } catch (e) {
    console.error(e);
    return Response.json({ error: 'GitHub is not answering' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
