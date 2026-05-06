'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coins, BarChart3 } from 'lucide-react';
import type { TokenTransfer, AllToken } from '@/lib/arc-types';
import { truncateAddress, timeAgo } from '@/lib/arc-utils';

interface Props {
  tokenTransfers: TokenTransfer[];
  allTokens: AllToken[];
}

export function TokenAnalysis({ tokenTransfers, allTokens }: Props) {
  const [subTab, setSubTab] = useState<'tokens' | 'recent'>('tokens');

  const tokenAnalysis = useMemo(() => {
    const analysis = new Map<string, {
      symbol: string;
      name: string;
      address: string;
      totalInteractions: number;
      last7d: number;
      firstSeen: string;
      lastSeen: string;
      types: Set<string>;
    }>();

    const sevenDaysAgo = Date.now() - 7 * 86400000;

    tokenTransfers.forEach(tf => {
      const addr = tf.token?.address_hash?.toLowerCase() || '';
      const symbol = tf.token?.symbol || 'Unknown';
      const name = tf.token?.name || symbol;

      if (!analysis.has(addr)) {
        analysis.set(addr, {
          symbol,
          name,
          address: addr,
          totalInteractions: 0,
          last7d: 0,
          firstSeen: tf.timestamp,
          lastSeen: tf.timestamp,
          types: new Set(),
        });
      }
      const entry = analysis.get(addr)!;
      entry.totalInteractions++;
      entry.lastSeen = tf.timestamp > entry.lastSeen ? tf.timestamp : entry.lastSeen;
      entry.firstSeen = tf.timestamp < entry.firstSeen ? tf.timestamp : entry.firstSeen;
      if (new Date(tf.timestamp).getTime() > sevenDaysAgo) {
        entry.last7d++;
      }
      if (tf.from?.hash) entry.types.add('sent');
      if (tf.to?.hash) entry.types.add('received');
    });

    return Array.from(analysis.values()).sort((a, b) => b.totalInteractions - a.totalInteractions);
  }, [tokenTransfers]);

  const statsSummary = useMemo(() => {
    const totalInteractions = tokenAnalysis.reduce((sum, t) => sum + t.totalInteractions, 0);
    const avgInteractions = tokenAnalysis.length > 0 ? totalInteractions / tokenAnalysis.length : 0;
    const activeTokens7d = tokenAnalysis.filter(t => t.last7d > 0).length;
    const mostActiveToken = tokenAnalysis.length > 0 ? tokenAnalysis[0].symbol : 'None';

    return { avgInteractions, activeTokens7d, mostActiveToken, tokenCount: tokenAnalysis.length };
  }, [tokenAnalysis]);

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-500" />
              Token Analysis
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Detailed token activity breakdown</p>
          </div>
          <div className="flex gap-1">
            <Button
              variant={subTab === 'tokens' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-7 text-xs ${subTab === 'tokens' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`}
              onClick={() => setSubTab('tokens')}
            >
              Tokens ({statsSummary.tokenCount})
            </Button>
            <Button
              variant={subTab === 'recent' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-7 text-xs ${subTab === 'recent' ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400' : ''}`}
              onClick={() => setSubTab('recent')}
            >
              Recent Activity
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {subTab === 'tokens' ? (
          <div className="space-y-2">
            {tokenAnalysis.map((token) => (
              <div key={token.address} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <Coins className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{token.name} ({token.symbol})</p>
                      <p className="text-[10px] text-muted-foreground">
                        First: {new Date(token.firstSeen).toLocaleDateString()} • Last: {new Date(token.lastSeen).toLocaleDateString()} • Type: {Array.from(token.types).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] h-5">{token.totalInteractions}</Badge>
                    <Badge className="text-[10px] h-5 bg-amber-500/10 text-amber-500 border-amber-500/30">{token.last7d}</Badge>
                  </div>
                </div>
              </div>
            ))}
            {tokenAnalysis.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Coins className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No token activity found</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {tokenTransfers.slice(0, 20).map((tf, i) => (
              <div key={i} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Coins className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm font-medium">{tf.token?.symbol || 'Unknown'}</span>
                    <Badge variant="outline" className="text-[10px] h-4">{tf.method}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{timeAgo(tf.timestamp)}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {truncateAddress(tf.from?.hash || '')} → {truncateAddress(tf.to?.hash || '')}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Statistics Summary */}
        <div className="mt-4 pt-4 border-t border-border/50">
          <h4 className="text-xs font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
            <BarChart3 className="w-3 h-3" />
            Statistics Summary
          </h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 rounded-lg bg-secondary/30">
              <p className="text-xs text-muted-foreground">Avg Interactions/Token</p>
              <p className="text-sm font-semibold">{statsSummary.avgInteractions.toFixed(2)}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-secondary/30">
              <p className="text-xs text-muted-foreground">Active Tokens (7d)</p>
              <p className="text-sm font-semibold">{statsSummary.activeTokens7d}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-secondary/30">
              <p className="text-xs text-muted-foreground">Most Active Token</p>
              <p className="text-sm font-semibold">{statsSummary.mostActiveToken}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
