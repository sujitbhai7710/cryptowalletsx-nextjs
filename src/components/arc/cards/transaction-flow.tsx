'use client';

import { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeftRight } from 'lucide-react';
import type { Transaction } from '@/lib/arc-types';
import { weiToNative } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
  address: string;
}

export function TransactionFlow({ transactions, address }: Props) {
  const flowData = useMemo(() => {
    const addr = address.toLowerCase();
    let inCount = 0;
    let outCount = 0;
    let inVolume = BigInt(0);
    let outVolume = BigInt(0);

    transactions.forEach((tx) => {
      const from = tx.from?.hash?.toLowerCase();
      const to = tx.to?.hash?.toLowerCase();
      const value = BigInt(String(tx.value || '0'));

      if (to === addr) {
        inCount++;
        inVolume += value;
      } else if (from === addr) {
        outCount++;
        outVolume += value;
      }
    });

    const total = inCount + outCount || 1;
    const inPct = Math.round((inCount / total) * 100);
    const outPct = 100 - inPct;

    return {
      inCount,
      outCount,
      inVolume: weiToNative(inVolume.toString(), 18),
      outVolume: weiToNative(outVolume.toString(), 18),
      inPct,
      outPct,
    };
  }, [transactions, address]);

  const maxCount = Math.max(flowData.inCount, flowData.outCount, 1);

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardContent className="p-6">
        <h3 className="text-sm font-semibold mb-5 flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-cyan-500" />
          Transaction Flow
        </h3>

        <div className="flex items-center gap-4">
          {/* IN side */}
          <div className="flex-1 text-right">
            <div className="mb-2">
              <span className="text-xs text-muted-foreground">Received (IN)</span>
              <p className="text-2xl font-bold text-cyan-500 count-up">{flowData.inCount}</p>
            </div>
            <div className="flex justify-end">
              <div
                className="h-8 rounded-l-lg bg-gradient-to-r from-cyan-500/20 to-cyan-500/60 transition-all duration-700 flex items-center justify-end pr-2"
                style={{ width: `${Math.max((flowData.inCount / maxCount) * 100, 15)}%` }}
              >
                <span className="text-[10px] font-mono text-cyan-300">{flowData.inPct}%</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1 font-mono">{flowData.inVolume} USDC</p>
          </div>

          {/* Center - Wallet */}
          <div className="flex flex-col items-center shrink-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border-2 border-cyan-500/40 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">YOU</span>
              </div>
            </div>
            <div className="flex flex-col items-center mt-1">
              <span className="text-[9px] text-cyan-500">↗ OUT</span>
              <span className="text-[9px] text-teal-500">↙ IN</span>
            </div>
          </div>

          {/* OUT side */}
          <div className="flex-1">
            <div className="mb-2">
              <span className="text-xs text-muted-foreground">Sent (OUT)</span>
              <p className="text-2xl font-bold text-teal-500 count-up">{flowData.outCount}</p>
            </div>
            <div
              className="h-8 rounded-r-lg bg-gradient-to-r from-teal-500/60 to-teal-500/20 transition-all duration-700 flex items-center pl-2"
              style={{ width: `${Math.max((flowData.outCount / maxCount) * 100, 15)}%` }}
            >
              <span className="text-[10px] font-mono text-teal-300">{flowData.outPct}%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1 font-mono">{flowData.outVolume} USDC</p>
          </div>
        </div>

        {/* Flow summary */}
        <div className="mt-4 pt-3 border-t border-border/30 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[10px] text-muted-foreground">Net Flow</p>
            <p className={`text-sm font-bold ${(parseFloat(flowData.inVolume) - parseFloat(flowData.outVolume)) >= 0 ? 'text-cyan-500' : 'text-rose-500'}`}>
              {(parseFloat(flowData.inVolume) - parseFloat(flowData.outVolume)).toFixed(2)} USDC
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Total Txns</p>
            <p className="text-sm font-bold">{transactions.length}</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Ratio</p>
            <p className="text-sm font-bold">{flowData.inCount}:{flowData.outCount}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
