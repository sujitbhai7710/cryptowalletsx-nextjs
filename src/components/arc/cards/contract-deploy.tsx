'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code2, Database } from 'lucide-react';
import type { Transaction } from '@/lib/arc-types';
import { truncateAddress } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
  address: string;
}

export function ContractDeploy({ transactions, address }: Props) {
  const addr = address.toLowerCase();
  const deployments = transactions.filter(
    tx => tx.to === null && tx.from?.hash?.toLowerCase() === addr
  );

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Code2 className="w-4 h-4 text-emerald-500" />
          Contract Deploy
          <span className="text-sm font-normal text-muted-foreground">
            {deployments.length} deployed contracts
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {deployments.length > 0 ? (
          <div className="space-y-2">
            {deployments.map((tx) => (
              <div key={tx.hash} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Code2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <div>
                    <a
                      href={`https://testnet.arcscan.app/tx/${tx.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono hover:text-emerald-500 transition-colors"
                    >
                      {truncateAddress(tx.hash, 8)}
                    </a>
                    <p className="text-xs text-muted-foreground">
                      {new Date(tx.timestamp).toLocaleDateString()} • Gas: {tx.gas_used || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Database className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm font-medium">No Contract Deployments</p>
            <p className="text-xs mt-1">This address has not deployed any smart contracts yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
