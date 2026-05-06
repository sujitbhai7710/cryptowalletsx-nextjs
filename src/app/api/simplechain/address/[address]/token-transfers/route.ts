export const runtime = 'edge';
import { NextRequest, NextResponse } from 'next/server';

const SIMPLECHAIN_API_BASE = 'https://testnet-explorer.simplechain.com/api/v2';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;
  const searchParams = request.nextUrl.searchParams;
  const queryParams = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (key !== 'XTransformPort') {
      queryParams.set(key, value);
    }
  });
  const queryStr = queryParams.toString();
  const url = `${SIMPLECHAIN_API_BASE}/addresses/${address}/token-transfers${queryStr ? `?${queryStr}` : ''}`;
  try {
    const res = await fetch(url, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) {
      return NextResponse.json({ error: `SimpleChain API error: ${res.status}` }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch token transfers' }, { status: 500 });
  }
}
