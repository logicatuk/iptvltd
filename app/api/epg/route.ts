import { NextRequest, NextResponse } from 'next/server';
import { queryEPG } from '@/lib/epg-xml-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'All';
    const search = searchParams.get('search') || '';
    const quality = searchParams.get('quality') || 'All';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '24', 10);
    const channelId = searchParams.get('channelId') || undefined;

    const result = queryEPG({
      category,
      search,
      quality,
      page,
      limit,
      channelId,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('EPG API error:', error);
    return NextResponse.json({ error: 'Failed to load EPG data' }, { status: 500 });
  }
}
