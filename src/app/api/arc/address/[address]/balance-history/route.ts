export const runtime = 'edge';
import { NextRequest, NextResponse } from 'next/server';

const ARC_API_BASE = 'https://testnet.arcscan.app/api/v2';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;
  try {
    const res = await fetch(`${ARC_API_BASE}/addresses/${address}/coin-balance-history`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) {
      return NextResponse.json({ error: `Arc API error: ${res.status}` }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch balance history' }, { status: 500 });
  }
}
