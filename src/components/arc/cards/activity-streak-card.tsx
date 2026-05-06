'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Flame, Clock, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import type { WalletStats } from '@/lib/arc-types';

interface Props {
  stats: WalletStats;
}

export function ActivityStreakCard({ stats }: Props) {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Flame className="w-4 h-4 text-emerald-500" />
          Activity Streak
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
              <Flame className="w-3 h-3 mr-1" />
              {stats.currentStreak}
            </Badge>
            <span className="text-xs text-muted-foreground">Current Streak</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-amber-500/15 text-amber-500 border-amber-500/30">
              <Flame className="w-3 h-3 mr-1" />
              {stats.bestStreak}
            </Badge>
            <span className="text-xs text-muted-foreground">Best Streak</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm font-medium">{stats.lastActivity}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm font-medium">{stats.walletAge} days</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm">{stats.daysActive} days</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarRange className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm">{stats.weeksActive} weeks</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
