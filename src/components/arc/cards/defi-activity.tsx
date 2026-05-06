'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Landmark, ArrowLeftRight, Droplets, HandCoins, Network, Vote } from 'lucide-react';
import type { WalletStats } from '@/lib/arc-types';

interface Props {
  stats: WalletStats;
}

const defiCategories = [
  { icon: Landmark, label: 'Staking', color: 'text-emerald-500', bgColor: 'bg-emerald-500/10', activities: 'stakingActivities', protocols: 'stakingProtocols' },
  { icon: ArrowLeftRight, label: 'Swapping', color: 'text-purple-500', bgColor: 'bg-purple-500/10', activities: 'swapActivities', protocols: 'swapProtocols' },
  { icon: Droplets, label: 'Liquidity', color: 'text-violet-500', bgColor: 'bg-violet-500/10', activities: 'liquidityActivities', protocols: 'liquidityProtocols' },
  { icon: HandCoins, label: 'Lending', color: 'text-orange-500', bgColor: 'bg-orange-500/10', activities: 'lendingActivities', protocols: 'lendingProtocols' },
  { icon: Network, label: 'Bridge', color: 'text-red-500', bgColor: 'bg-red-500/10', activities: 'bridgeActivities', protocols: 'bridgeProtocols' },
  { icon: Vote, label: 'Governance', color: 'text-blue-500', bgColor: 'bg-blue-500/10', activities: 'governanceActivities', protocols: 'governanceProtocols' },
] as const;

export function DefiActivity({ stats }: Props) {
  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Landmark className="w-4 h-4 text-emerald-500" />
          DeFi Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {defiCategories.map((cat) => {
            const activities = stats[cat.activities] as number;
            const protocols = stats[cat.protocols] as number;
            return (
              <div key={cat.label} className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-lg ${cat.bgColor} flex items-center justify-center`}>
                    <cat.icon className={`w-4 h-4 ${cat.color}`} />
                  </div>
                  <span className="text-sm font-medium">{cat.label}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">Total Activities</span>
                    <span className="text-sm font-semibold">{activities}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">Last 7 Days</span>
                    <Badge variant="secondary" className="text-[10px] h-4">0</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">Unique Protocols</span>
                    <span className="text-sm font-semibold">{protocols}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
