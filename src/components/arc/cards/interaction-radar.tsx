'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Radar } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Radar as RechartsRadar } from 'recharts';
import type { WalletStats } from '@/lib/arc-types';

interface Props {
  stats: WalletStats;
}

export function InteractionRadar({ stats }: Props) {
  // Normalize each category to 0-100 scale
  const data = [
    {
      category: 'Transactions',
      value: Math.min(Math.round(stats.totalTransactions * 1.5), 100),
      fullMark: 100,
    },
    {
      category: 'Contracts',
      value: Math.min(Math.round(stats.uniqueContracts * 5), 100),
      fullMark: 100,
    },
    {
      category: 'NFTs',
      value: Math.min(Math.round(stats.nftUnique * 8), 100),
      fullMark: 100,
    },
    {
      category: 'Tokens',
      value: Math.min(Math.round(stats.tokenDiversity * 10), 100),
      fullMark: 100,
    },
    {
      category: 'DeFi',
      value: Math.min(Math.round(
        (stats.stakingActivities + stats.swapActivities + stats.liquidityActivities) * 5
      ), 100),
      fullMark: 100,
    },
    {
      category: 'Staking',
      value: Math.min(Math.round(stats.stakingActivities * 10), 100),
      fullMark: 100,
    },
  ];

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Radar className="w-4 h-4 text-violet-500" />
          Interaction Diversity
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="currentColor" opacity={0.15} />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fontSize: 10, fill: 'currentColor', opacity: 0.6 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 8, fill: 'currentColor', opacity: 0.3 }}
              tickCount={4}
            />
            <RechartsRadar
              name="Activity"
              dataKey="value"
              stroke="#06b6d4"
              fill="#06b6d4"
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Category scores */}
        <div className="mt-3 pt-3 border-t border-border/30 grid grid-cols-3 gap-2">
          {data.map((d) => (
            <div key={d.category} className="text-center">
              <p className="text-[10px] text-muted-foreground">{d.category}</p>
              <p className="text-sm font-bold">{d.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
