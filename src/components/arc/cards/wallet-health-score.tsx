'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import type { WalletStats } from '@/lib/arc-types';

interface Props {
  stats: WalletStats;
}

function getHealthColor(score: number): string {
  if (score >= 60) return '#06b6d4';
  if (score >= 30) return '#f59e0b';
  return '#f43f5e';
}

function getHealthLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Moderate';
  if (score >= 20) return 'Needs Work';
  return 'New Wallet';
}

export function WalletHealthScore({ stats }: Props) {
  // Calculate sub-scores using logarithmic scaling (matching main score system)
  const activityScore = Math.min(Math.round(Math.log10(1 + stats.totalTransactions) * 10), 35);
  const diversityScore = Math.min(Math.round(
    Math.log10(1 + stats.uniqueContracts) * 8 +
    Math.log10(1 + stats.tokenDiversity) * 5 +
    Math.log10(1 + stats.nftUnique) * 4
  ), 35);
  const consistencyScore = Math.min(Math.round(
    Math.log10(1 + stats.bestStreak) * 6 +
    Math.log10(1 + stats.daysActive) * 4 +
    (stats.walletAge > 0 ? Math.log10(1 + stats.walletAge) * 5 : 0)
  ), 30);

  const healthScore = Math.min(activityScore + diversityScore + consistencyScore, 100);
  const color = getHealthColor(healthScore);
  const circumference = 2 * Math.PI * 52;
  const strokeDashoffset = circumference - (healthScore / 100) * circumference;

  const subScores = [
    { label: 'Activity', score: activityScore, max: 35, weight: '35%' },
    { label: 'Diversity', score: diversityScore, max: 35, weight: '35%' },
    { label: 'Consistency', score: consistencyScore, max: 30, weight: '30%' },
  ];

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-500" />
          Wallet Health Score
        </h3>
        <div className="flex items-center gap-6">
          {/* Radial gauge */}
          <div className="relative w-32 h-32 shrink-0">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
              <defs>
                <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="40%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted/30"
              />
              <circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="url(#healthGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="score-circle-animated"
                style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold count-up" style={{ color }}>{healthScore}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Health</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="flex-1 space-y-3">
            <div className="mb-2">
              <span className="text-sm font-bold" style={{ color }}>{getHealthLabel(healthScore)}</span>
            </div>
            {subScores.map((sub) => (
              <div key={sub.label}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{sub.label} <span className="text-muted-foreground/60">({sub.weight})</span></span>
                  <span className="font-semibold">{sub.score}/{sub.max}</span>
                </div>
                <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${Math.min((sub.score / sub.max) * 100, 100)}%`,
                      background: `linear-gradient(90deg, ${color}, ${color}88)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
