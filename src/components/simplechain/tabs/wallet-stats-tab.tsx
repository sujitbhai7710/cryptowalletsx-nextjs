'use client';

import { motion } from 'framer-motion';
import { Award, Flame, ArrowUpRight, ArrowDownRight, CheckCircle2, Building2, DollarSign, Palette, Receipt, Wallet, Layers, Repeat, Coins, Activity, TrendingUp, BarChart3, Database, Code2, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { truncateAddress } from '@/lib/arc-utils';
import { calculateSimpleChainWalletStats } from '@/lib/simplechain-utils';
import type { AddressDetails, Transaction, TokenTransfer, TokenBalance, NFTItem, AllToken } from '@/lib/arc-types';
import { ScoreBadge } from '../../arc/cards/score-badge';
import { ActivityStreakCard } from '../../arc/cards/activity-streak-card';
import { TransactionVisualizer } from '../../arc/cards/transaction-visualizer';
import { TransactionsList } from '../../arc/cards/transactions-list';
import { AnalysisSection } from '../../arc/cards/analysis-section';
import { DefiActivity } from '../../arc/cards/defi-activity';
import { TokenAnalysis } from '../../arc/cards/token-analysis';
import { ContractDeploy } from '../../arc/cards/contract-deploy';
import { ProtocolsTable } from '../../arc/cards/protocols-table';
import { WalletHealthScore } from '../../arc/cards/wallet-health-score';
import { TransactionFlow } from '../../arc/cards/transaction-flow';
import { GasFeeTimeline } from '../../arc/cards/gas-fee-timeline';
import { InteractionRadar } from '../../arc/cards/interaction-radar';
import { WalletComparison } from '../../arc/cards/wallet-comparison';

interface Props {
  addressDetails: AddressDetails | null;
  transactions: Transaction[];
  tokenTransfers: TokenTransfer[];
  tokenBalances: TokenBalance[];
  nfts: NFTItem[];
  allTokens: AllToken[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export function SimpleChainWalletStatsTab({
  addressDetails,
  transactions,
  tokenTransfers,
  tokenBalances,
  nfts,
  allTokens,
}: Props) {
  const stats = calculateSimpleChainWalletStats(addressDetails, transactions, tokenTransfers, tokenBalances, nfts, allTokens);

  const statCards = [
    {
      icon: Activity,
      label: 'Interactions',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      metrics: [
        { label: 'Total', value: stats.totalTransactions },
        { label: 'Out', value: stats.outTransactions },
        { label: 'In', value: stats.inTransactions },
        { label: 'Approve', value: stats.approveCount },
      ],
      change: `+${stats.sevenDayChange.interactions}d`,
    },
    {
      icon: Building2,
      label: 'Interacted Contracts',
      color: 'text-teal-500',
      bgColor: 'bg-teal-500/10',
      metrics: [
        { label: 'Unique', value: stats.uniqueContracts },
        { label: 'Deploy', value: stats.deployCount || '-' },
        { label: 'Total', value: stats.totalInteractions },
      ],
      change: `+${stats.sevenDayChange.contracts}d`,
    },
    {
      icon: DollarSign,
      label: 'Volume',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      metrics: [
        { label: 'USD', value: stats.volumeUSD },
        { label: '', value: stats.volumeNative },
      ],
      change: `+${stats.sevenDayChange.volume}d`,
    },
    {
      icon: Palette,
      label: 'NFT Mint',
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
      metrics: [
        { label: 'Unique', value: stats.uniqueNFTs },
        { label: 'Total', value: stats.totalMints },
      ],
      change: `+${stats.sevenDayChange.nfts}d`,
    },
    {
      icon: Receipt,
      label: 'Fees (SRW)',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      metrics: [
        { label: 'USD', value: stats.feesUSD },
        { label: '', value: stats.feesNative },
      ],
      change: `+${stats.sevenDayChange.fees}d`,
    },
    {
      icon: Wallet,
      label: 'Balance (SRW)',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      metrics: [
        { label: 'USD', value: stats.balanceUSD },
        { label: '', value: stats.balanceNative },
      ],
      change: '0d',
    },
    {
      icon: Layers,
      label: 'Staking & Liquidity',
      color: 'text-violet-500',
      bgColor: 'bg-violet-500/10',
      metrics: [
        { label: 'Total', value: stats.stakingActivities },
        { label: 'Unique', value: stats.stakingProtocols },
      ],
      change: '0d',
    },
    {
      icon: Repeat,
      label: 'Unique Tokens Trade',
      color: 'text-sky-500',
      bgColor: 'bg-sky-500/10',
      metrics: [
        { label: 'Total', value: stats.totalTrades },
        { label: 'Unique', value: stats.uniqueTokenTrades },
      ],
      change: `+${stats.sevenDayChange.tokens}d`,
    },
    {
      icon: Coins,
      label: 'Tokens',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      metrics: [
        { label: 'NFT Unique', value: stats.nftUnique },
        { label: 'Token Unique', value: stats.tokenUnique },
      ],
      change: '0d',
    },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Wallet Health Score + Activity Streak Row */}
      <motion.div variants={item} className="grid md:grid-cols-2 gap-4">
        <WalletHealthScore stats={stats} />
        <ActivityStreakCard stats={stats} />
      </motion.div>

      {/* Score Badge Row */}
      <motion.div variants={item}>
        <ScoreBadge score={stats.score} rank={stats.rank} />
      </motion.div>

      {/* Stats Cards Grid */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => (
          <Card key={card.label} className="glass-card bg-card/60 border-border/40 card-hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                    <card.icon className={`w-4 h-4 ${card.color}`} />
                  </div>
                  <span className="text-sm font-medium">{card.label}</span>
                </div>
                <Badge variant="secondary" className={`text-xs ${card.change !== '0d' ? 'text-emerald-500 bg-emerald-500/10' : 'text-muted-foreground'}`}>
                  {card.change}
                </Badge>
              </div>
              <div className="space-y-1.5">
                {card.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between">
                    {metric.label && <span className="text-xs text-muted-foreground">{metric.label}</span>}
                    <span className={`text-sm font-semibold ${!metric.label ? 'ml-auto' : ''}`}>
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Transaction Flow + Gas Fee Timeline */}
      <motion.div variants={item} className="grid md:grid-cols-2 gap-4">
        <TransactionFlow transactions={transactions} address={addressDetails?.hash || ''} />
        <GasFeeTimeline transactions={transactions} />
      </motion.div>

      {/* Interaction Radar + Wallet Comparison */}
      <motion.div variants={item} className="grid md:grid-cols-2 gap-4">
        <InteractionRadar stats={stats} />
        <WalletComparison stats={stats} />
      </motion.div>

      {/* Transaction Visualizer */}
      <motion.div variants={item}>
        <TransactionVisualizer transactions={transactions} />
      </motion.div>

      {/* Transactions List */}
      <motion.div variants={item}>
        <TransactionsList transactions={transactions} address={addressDetails?.hash || ''} />
      </motion.div>

      {/* Analysis Section */}
      <motion.div variants={item}>
        <AnalysisSection stats={stats} transactions={transactions} />
      </motion.div>

      {/* DeFi Activity */}
      <motion.div variants={item}>
        <DefiActivity stats={stats} />
      </motion.div>

      {/* Token Analysis */}
      <motion.div variants={item}>
        <TokenAnalysis tokenTransfers={tokenTransfers} allTokens={allTokens} />
      </motion.div>

      {/* Contract Deploy */}
      <motion.div variants={item}>
        <ContractDeploy transactions={transactions} address={addressDetails?.hash || ''} />
      </motion.div>

      {/* Protocols Table */}
      <motion.div variants={item}>
        <ProtocolsTable transactions={transactions} address={addressDetails?.hash || ''} />
      </motion.div>
    </motion.div>
  );
}
