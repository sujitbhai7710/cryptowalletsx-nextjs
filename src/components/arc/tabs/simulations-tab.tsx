'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Rocket, Info, Star, Gift, TrendingUp, ArrowLeftRight, Activity, Building2 } from 'lucide-react';
import type { Transaction, TokenTransfer, AddressDetails } from '@/lib/arc-types';

interface Props {
  transactions: Transaction[];
  tokenTransfers: TokenTransfer[];
  addressDetails: AddressDetails | null;
}

const networks = ['Arbitrum', 'Starknet', 'Celestia', 'Optimism'] as const;

interface SimulationResult {
  distinctMonths: { score: number; max: number; weight: number };
  bridge: { score: number; max: number; weight: number };
  volume: { score: number; max: number; weight: number };
  interactions: { score: number; max: number; weight: number };
  contracts: { score: number; max: number; weight: number };
  totalScore: number;
  estimatedReward: string;
}

function simulateAirdrop(transactions: Transaction[], tokenTransfers: TokenTransfer[], _network: string): SimulationResult {
  const months = new Set(transactions.map(tx => {
    const d = new Date(tx.timestamp);
    return `${d.getFullYear()}-${d.getMonth()}`;
  }));
  const distinctMonths = Math.min(months.size, 6);
  const bridgeScore = transactions.some(tx => tx.method?.toLowerCase().includes('bridge')) ? 20 : 0;

  const totalVolume = transactions.reduce((sum, tx) => sum + parseFloat(tx.value || '0'), 0);
  const volumeLevel = totalVolume > 1e18 ? 25 : totalVolume > 1e17 ? 20 : totalVolume > 1e16 ? 15 : totalVolume > 1e15 ? 10 : totalVolume > 0 ? 5 : 0;

  const interactionsScore = Math.min(transactions.length * 0.5, 25);

  const contracts = new Set(transactions.filter(tx => tx.to?.is_contract).map(tx => tx.to?.hash?.toLowerCase()));
  const contractsScore = Math.min(contracts.size * 3, 25);

  const totalScore = (distinctMonths / 6) * 25 + bridgeScore + volumeLevel + interactionsScore + contractsScore;

  let estimatedReward = '0';
  if (totalScore > 80) estimatedReward = '500-1000';
  else if (totalScore > 60) estimatedReward = '200-500';
  else if (totalScore > 40) estimatedReward = '50-200';
  else if (totalScore > 20) estimatedReward = '10-50';
  else if (totalScore > 0) estimatedReward = '1-10';

  return {
    distinctMonths: { score: distinctMonths, max: 6, weight: 25 },
    bridge: { score: bridgeScore, max: 20, weight: 20 },
    volume: { score: volumeLevel, max: 25, weight: 25 },
    interactions: { score: Math.round(interactionsScore), max: 25, weight: 25 },
    contracts: { score: Math.round(contractsScore), max: 25, weight: 25 },
    totalScore: Math.round(totalScore),
    estimatedReward,
  };
}

export function SimulationsTab({ transactions, tokenTransfers, addressDetails }: Props) {
  const [selectedNetwork, setSelectedNetwork] = useState<string>('Arbitrum');

  const result = useMemo(
    () => simulateAirdrop(transactions, tokenTransfers, selectedNetwork),
    [transactions, tokenTransfers, selectedNetwork]
  );

  const criteria = [
    { key: 'distinctMonths' as const, label: 'Distinct Months', icon: Star, color: 'text-amber-500', bgColor: 'bg-amber-500/10' },
    { key: 'bridge' as const, label: 'Bridge', icon: ArrowLeftRight, color: 'text-red-500', bgColor: 'bg-red-500/10' },
    { key: 'volume' as const, label: 'Volume', icon: TrendingUp, color: 'text-emerald-500', bgColor: 'bg-emerald-500/10' },
    { key: 'interactions' as const, label: 'Interactions', icon: Activity, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
    { key: 'contracts' as const, label: 'Contracts', icon: Building2, color: 'text-purple-500', bgColor: 'bg-purple-500/10' },
  ];

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Entertainment Only</p>
          <p className="text-xs text-amber-600/80 dark:text-amber-400/80 mt-1">
            Airdrop simulations are for entertainment purposes only and based on past patterns from other networks.
            This does not guarantee any actual airdrop rewards.
          </p>
        </div>
      </div>

      {/* Network Selector */}
      <div className="flex flex-wrap gap-1">
        {networks.map((net) => (
          <Button
            key={net}
            variant={selectedNetwork === net ? 'secondary' : 'ghost'}
            size="sm"
            className={`text-xs ${selectedNetwork === net ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`}
            onClick={() => setSelectedNetwork(net)}
          >
            {net}
          </Button>
        ))}
      </div>

      {/* Score Card */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardContent className="p-6 text-center">
          <Rocket className="w-10 h-10 mx-auto mb-3 text-emerald-500" />
          <h3 className="text-2xl font-bold gradient-text">{result.totalScore} Points</h3>
          <p className="text-sm text-muted-foreground mt-1">Airdrop Score ({selectedNetwork} pattern)</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Gift className="w-4 h-4 text-emerald-500" />
            <span className="text-lg font-semibold">Estimated: {result.estimatedReward} tokens</span>
          </div>
        </CardContent>
      </Card>

      {/* Criteria Breakdown */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Criteria Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {criteria.map((criterion) => {
              const data = result[criterion.key];
              const percentage = Math.min((data.score / data.max) * 100, 100);
              return (
                <div key={criterion.key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-lg ${criterion.bgColor} flex items-center justify-center`}>
                        <criterion.icon className={`w-3.5 h-3.5 ${criterion.color}`} />
                      </div>
                      <span className="text-sm font-medium">{criterion.label}</span>
                    </div>
                    <span className="text-sm font-semibold">{data.score}/{data.max}</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
