export const runtime = 'edge';
import { NextRequest, NextResponse } from 'next/server';

const ARC_API_BASE = 'https://testnet.arcscan.app/api/v2';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;
  const searchParams = request.nextUrl.searchParams;
  // Blockscout uses cursor-based pagination via next_page_params
  const queryParams = new URLSearchParams();
  // Forward any pagination params from the client
  searchParams.forEach((value, key) => {
    if (key !== 'XTransformPort') {
      queryParams.set(key, value);
    }
  });
  const queryStr = queryParams.toString();
  const url = `${ARC_API_BASE}/addresses/${address}/transactions${queryStr ? `?${queryStr}` : ''}`;
  try {
    const res = await fetch(url, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) {
      return NextResponse.json({ error: `Arc API error: ${res.status}` }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}
