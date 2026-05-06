'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowDownRight, ExternalLink, ChevronDown, ChevronUp, CheckCircle2, XCircle, Clock } from 'lucide-react';
import type { Transaction } from '@/lib/arc-types';
import { truncateAddress, weiToNative, timeAgo } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
  address: string;
}

export function TransactionsList({ transactions, address }: Props) {
  const [showAll, setShowAll] = useState(false);
  const displayTxs = showAll ? transactions : transactions.slice(0, 10);
  const addr = address.toLowerCase();

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-500" />
              Transactions
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              {transactions.length} transactions • Chronological order
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
          {displayTxs.map((tx) => {
            const isOutgoing = tx.from?.hash?.toLowerCase() === addr;
            const isIncoming = tx.to?.hash?.toLowerCase() === addr;
            const isSuccess = tx.status === 'ok' || tx.result === 'success';

            return (
              <div
                key={tx.hash}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isOutgoing ? 'bg-emerald-500/15' : 'bg-blue-500/15'}`}>
                  {isOutgoing ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://testnet.arcscan.app/tx/${tx.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono hover:text-emerald-500 transition-colors truncate"
                    >
                      {tx.hash.slice(0, 10)}...{tx.hash.slice(-6)}
                    </a>
                    {isSuccess ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-3 h-3 text-destructive shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">
                      {isOutgoing ? 'To:' : 'From:'} {truncateAddress(isOutgoing ? (tx.to?.hash || '') : (tx.from?.hash || ''))}
                    </span>
                    <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                      {tx.method || 'Transfer'}
                    </Badge>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-medium">{weiToNative(String(tx.value))} USDC</p>
                  <p className="text-xs text-muted-foreground">{timeAgo(tx.timestamp)}</p>
                </div>
              </div>
            );
          })}
        </div>
        {transactions.length > 10 && (
          <Button
            variant="ghost"
            className="w-full mt-3 text-xs"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? <ChevronUp className="w-3 h-3 mr-1" /> : <ChevronDown className="w-3 h-3 mr-1" />}
            {showAll ? 'Show Less' : `Show All ${transactions.length} Transactions`}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
