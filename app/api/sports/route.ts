import { NextRequest, NextResponse } from 'next/server';
import {
  getSportsCenterData,
  getMatchesByDate,
  groupMatchesByCompetition,
  getCompetitionStandings,
  getTopScorers,
  ALL_COMPETITIONS,
} from '@/lib/football';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const type = searchParams.get('type');
    const competition = (searchParams.get('competition') || 'CL').toUpperCase();

    // 1. If date query is provided (e.g. ?date=2026-10-25 or ?date=2026-10-26)
    if (date) {
      const matches = await getMatchesByDate(date);
      const grouped = groupMatchesByCompetition(matches);

      return NextResponse.json({
        date,
        totalMatches: matches.length,
        grouped,
        matches,
      }, {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        },
      });
    }

    // 2. If list of all supported leagues requested
    if (type === 'leagues') {
      return NextResponse.json({
        competitions: ALL_COMPETITIONS,
      });
    }

    // 3. If standings only requested (e.g. ?type=standings&competition=PL)
    if (type === 'standings') {
      const standings = await getCompetitionStandings(competition, 20);
      return NextResponse.json({
        competition,
        standings,
      }, {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
        },
      });
    }

    // 4. If top scorers only requested (e.g. ?type=scorers&competition=PL)
    if (type === 'scorers') {
      const scorers = await getTopScorers(competition, 15);
      return NextResponse.json({
        competition,
        scorers,
      }, {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
        },
      });
    }

    // 5. Default: Sports Center dashboard data for requested competition
    const data = await getSportsCenterData(competition);

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=60',
      },
    });
  } catch (err: any) {
    console.error('[API /api/sports] Error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch sports data', details: err?.message || String(err) },
      { status: 500 }
    );
  }
}
