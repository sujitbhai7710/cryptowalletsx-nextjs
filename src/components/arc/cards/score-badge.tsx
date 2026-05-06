'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Props {
  score: number;
  rank: string;
}

const rankConfig: Record<string, { emoji: string; color: string; textColor: string; borderColor: string; bgColor: string; description: string }> = {
  BRONZE: {
    emoji: '🥉',
    color: '#cd7f32',
    textColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-500/30',
    bgColor: 'bg-amber-500/10',
    description: 'Getting started on Arc Testnet. Keep building your on-chain activity!',
  },
  SILVER: {
    emoji: '🥈',
    color: '#c0c0c0',
    textColor: 'text-slate-300 dark:text-slate-200',
    borderColor: 'border-slate-400/30',
    bgColor: 'bg-slate-400/10',
    description: 'Solid activity on Arc Testnet. You\'re building real on-chain presence!',
  },
  GOLD: {
    emoji: '🥇',
    color: '#ffd700',
    textColor: 'text-yellow-500 dark:text-yellow-400',
    borderColor: 'border-yellow-500/30',
    bgColor: 'bg-yellow-500/10',
    description: 'Impressive on Arc Testnet! Strong transaction volume and DeFi engagement.',
  },
  PLATINUM: {
    emoji: '💎',
    color: '#e5e4e2',
    textColor: 'text-cyan-300 dark:text-cyan-200',
    borderColor: 'border-cyan-400/30',
    bgColor: 'bg-cyan-400/10',
    description: 'Elite status! Deep protocol usage and consistent chain activity.',
  },
  DIAMOND: {
    emoji: '💠',
    color: '#b9f2ff',
    textColor: 'text-blue-300 dark:text-blue-200',
    borderColor: 'border-blue-400/30',
    bgColor: 'bg-blue-400/10',
    description: 'Top tier! Maximum on-chain mastery across all categories.',
  },
};

export function ScoreBadge({ score, rank }: Props) {
  const config = rankConfig[rank] || rankConfig.BRONZE;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6 flex items-center gap-6">
        <div className="relative w-28 h-28 shrink-0">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="text-muted/50"
            />
            <circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke={config.color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="score-circle-animated"
              style={{ filter: `drop-shadow(0 0 8px ${config.color}60)` }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color: config.color }}>{score}</span>
            <span className="text-[10px] text-muted-foreground">SCORE</span>
          </div>
        </div>
        <div className="space-y-2">
          <Badge className={`${config.textColor} ${config.borderColor} ${config.bgColor} border text-sm font-bold px-3 py-1 gap-1.5`}>
            <span className="text-base">{config.emoji}</span>
            {rank}
          </Badge>
          <p className="text-sm text-muted-foreground">
            {config.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
