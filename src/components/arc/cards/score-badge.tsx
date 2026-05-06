'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award } from 'lucide-react';

interface Props {
  score: number;
  rank: string;
}

const rankColors: Record<string, string> = {
  NEWBIE: 'text-gray-400 border-gray-400/30 bg-gray-400/10',
  ADVENTURER: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  EXPLORER: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  VETERAN: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
  LEGEND: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
};

const scoreColors: Record<string, string> = {
  NEWBIE: '#9ca3af',
  ADVENTURER: '#34d399',
  EXPLORER: '#60a5fa',
  VETERAN: '#c084fc',
  LEGEND: '#fbbf24',
};

export function ScoreBadge({ score, rank }: Props) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = scoreColors[rank] || scoreColors.NEWBIE;

  return (
    <Card className="bg-card/50 border-border/50">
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
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="score-circle-animated"
              style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color }}>{score}</span>
            <span className="text-[10px] text-muted-foreground">SCORE</span>
          </div>
        </div>
        <div className="space-y-2">
          <Badge className={`${rankColors[rank]} border text-sm font-bold px-3 py-1`}>
            <Award className="w-3.5 h-3.5 mr-1" />
            {rank}
          </Badge>
          <p className="text-sm text-muted-foreground">
            Based on transaction activity, contract interactions, and token diversity.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
