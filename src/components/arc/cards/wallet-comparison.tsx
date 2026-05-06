'use client';

import { Card, CardContent } from '@/components/ui/card';
import { GitCompareArrows } from 'lucide-react';
import type { WalletStats } from '@/lib/arc-types';
import { formatUSD } from '@/lib/arc-utils';

interface Props {
  stats: WalletStats;
}

// Average Arc testnet user benchmarks
const averages = {
  transactions: 25,
  contracts: 8,
  balance: 50, // USDC
  nfts: 3,
  fees: 0.5, // USDC
};

export function WalletComparison({ stats }: Props) {
  const balanceNum = parseFloat(stats.balanceUSD.replace(/[$,]/g, '')) || 0;
  const feesNum = parseFloat(stats.feesUSD.replace(/[$,]/g, '')) || 0;

  const comparisons = [
    {
      label: 'Transactions',
      yours: stats.totalTransactions,
      avg: averages.transactions,
      max: Math.max(stats.totalTransactions, averages.transactions) * 1.2,
      color: 'from-cyan-500 to-cyan-400',
      avgColor: 'bg-cyan-500/20',
    },
    {
      label: 'Contracts',
      yours: stats.uniqueContracts,
      avg: averages.contracts,
      max: Math.max(stats.uniqueContracts, averages.contracts) * 1.2,
      color: 'from-teal-500 to-teal-400',
      avgColor: 'bg-teal-500/20',
    },
    {
      label: 'Balance',
      yours: balanceNum,
      avg: averages.balance,
      max: Math.max(balanceNum, averages.balance) * 1.2,
      color: 'from-emerald-500 to-emerald-400',
      avgColor: 'bg-emerald-500/20',
      format: (v: number) => formatUSD(v),
    },
    {
      label: 'NFTs',
      yours: stats.nftUnique,
      avg: averages.nfts,
      max: Math.max(stats.nftUnique, averages.nfts) * 1.2,
      color: 'from-violet-500 to-violet-400',
      avgColor: 'bg-violet-500/20',
    },
    {
      label: 'Fees',
      yours: feesNum,
      avg: averages.fees,
      max: Math.max(feesNum, averages.fees) * 1.2,
      color: 'from-amber-500 to-amber-400',
      avgColor: 'bg-amber-500/20',
      format: (v: number) => formatUSD(v),
    },
  ];

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <GitCompareArrows className="w-4 h-4 text-rose-500" />
          Wallet vs Average User
        </h3>

        <div className="space-y-4">
          {comparisons.map((comp) => {
            const max = comp.max || 1;
            const yourPct = Math.min((comp.yours / max) * 100, 100);
            const avgPct = Math.min((comp.avg / max) * 100, 100);
            const format = comp.format || ((v: number) => Math.round(v).toString());
            const isAbove = comp.yours >= comp.avg;

            return (
              <div key={comp.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">{comp.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${isAbove ? 'text-cyan-500' : 'text-rose-500'}`}>
                      You: {format(comp.yours)}
                    </span>
                    <span className="text-muted-foreground">|</span>
                    <span className="text-muted-foreground">Avg: {format(comp.avg)}</span>
                  </div>
                </div>
                {/* Your bar */}
                <div className="h-3 rounded-full bg-muted/30 overflow-hidden mb-1 relative">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${comp.color} transition-all duration-700`}
                    style={{ width: `${yourPct}%` }}
                  />
                  {/* Average marker */}
                  <div
                    className="absolute top-0 h-full w-0.5 bg-foreground/50"
                    style={{ left: `${avgPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-border/30 flex items-center gap-4 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-2 rounded-sm bg-gradient-to-r from-cyan-500 to-cyan-400" />
            <span>Your wallet</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-0.5 h-2 bg-foreground/50" />
            <span>Arc avg</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
