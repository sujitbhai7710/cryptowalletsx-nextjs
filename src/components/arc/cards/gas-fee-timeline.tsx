'use client';

import { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Fuel } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { Transaction } from '@/lib/arc-types';
import { weiToNative, formatUSD } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
}

export function GasFeeTimeline({ transactions }: Props) {
  const { chartData, totalFees, avgFee, peakFee } = useMemo(() => {
    // Group fees by day
    const dayMap = new Map<string, { date: string; fees: number; count: number }>();
    
    transactions.forEach((tx) => {
      const feeWei = tx.fee?.value || '0';
      const feeNative = parseFloat(weiToNative(feeWei, 18));
      const date = new Date(tx.timestamp);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      
      const existing = dayMap.get(key);
      if (existing) {
        existing.fees += feeNative;
        existing.count += 1;
      } else {
        dayMap.set(key, { date: key, fees: feeNative, count: 1 });
      }
    });

    const chartData = Array.from(dayMap.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((d) => ({
        date: d.date.slice(5), // MM-DD format
        fees: parseFloat(d.fees.toFixed(6)),
        count: d.count,
      }));

    const allFees = transactions.map((tx) => parseFloat(weiToNative(tx.fee?.value || '0', 18)));
    const totalFees = allFees.reduce((sum, f) => sum + f, 0);
    const avgFee = allFees.length > 0 ? totalFees / allFees.length : 0;
    const peakFee = allFees.length > 0 ? Math.max(...allFees) : 0;

    return { chartData, totalFees, avgFee, peakFee };
  }, [transactions]);

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Fuel className="w-4 h-4 text-amber-500" />
          Gas Fee Timeline
        </h3>

        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="gasGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10 }} 
                stroke="currentColor" 
                opacity={0.4}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 10 }} 
                stroke="currentColor" 
                opacity={0.4}
                tickFormatter={(v: number) => v.toFixed(2)}
                width={50}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
                formatter={(value: number) => [`${value.toFixed(6)} USDC`, 'Fees']}
              />
              <Area
                type="monotone"
                dataKey="fees"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#gasGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
            No transaction data available
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-border/30 grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-[10px] text-muted-foreground">Total Fees</p>
            <p className="text-sm font-bold text-amber-500">{formatUSD(totalFees)}</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Avg Fee</p>
            <p className="text-sm font-bold">{formatUSD(avgFee)}</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Peak Fee</p>
            <p className="text-sm font-bold">{formatUSD(peakFee)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
