'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, TrendingUp, Calculator } from 'lucide-react';
import type { WalletStats, Transaction } from '@/lib/arc-types';
import { truncateAddress } from '@/lib/arc-utils';

interface Props {
  stats: WalletStats;
  transactions: Transaction[];
}

export function AnalysisSection({ stats, transactions }: Props) {
  const [mode, setMode] = useState<'basic' | 'advanced'>('basic');

  const basicMetrics = [
    { label: 'Fee Per Transaction', value: stats.feePerTransaction, sub: '/ $0.00 USD' },
    { label: 'Volume Per Transaction', value: stats.volumePerTransaction, sub: '/ $0.00 USD' },
    { label: 'Total Contract/NFT Ratio', value: stats.contractNftRatio },
    { label: 'Daily Transaction Average', value: stats.dailyTxAverage },
    { label: 'Monthly Transaction Average', value: stats.monthlyTxAverage },
  ];

  const advancedMetrics = [
    { label: 'Total Transactions', value: stats.totalTransactions.toString() },
    { label: 'Highest Volume Transaction', value: stats.highestVolumeTx },
    { label: 'Transaction Approval Rate', value: stats.approvalRate },
    {
      label: 'Most Interacted Contract',
      value: stats.mostInteractedContract ? truncateAddress(stats.mostInteractedContract) : 'None',
      sub: stats.mostInteractedContractCount > 0 ? `${stats.mostInteractedContractCount} interactions • ${((stats.mostInteractedContractCount / stats.totalTransactions) * 100).toFixed(1)}%` : undefined,
    },
    {
      label: 'Token Diversity',
      value: `${stats.tokenDiversity} unique tokens`,
      sub: stats.mostUsedToken ? `most used: ${stats.mostUsedToken} (${stats.mostUsedTokenCount} times)` : undefined,
    },
  ];

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-500" />
              Analysis
            </CardTitle>
          </div>
          <div className="flex gap-1">
            <Button
              variant={mode === 'basic' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-7 text-xs ${mode === 'basic' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400' : ''}`}
              onClick={() => setMode('basic')}
            >
              Basic
            </Button>
            <Button
              variant={mode === 'advanced' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-7 text-xs ${mode === 'advanced' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400' : ''}`}
              onClick={() => setMode('advanced')}
            >
              Advanced
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-2 gap-3">
          {(mode === 'basic' ? basicMetrics : advancedMetrics).map((metric) => (
            <div key={metric.label} className="p-3 rounded-lg bg-secondary/30">
              <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-sm font-semibold">{metric.value}</p>
              {metric.sub && <p className="text-xs text-muted-foreground mt-0.5">{metric.sub}</p>}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
