'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle, ExternalLink, Lock } from 'lucide-react';
import type { Transaction, TokenTransfer } from '@/lib/arc-types';
import { truncateAddress, timeAgo } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
  tokenTransfers: TokenTransfer[];
}

export function SimpleChainApprovalsTab({ transactions, tokenTransfers }: Props) {
  const approveTxs = transactions.filter(
    tx => tx.method?.toLowerCase() === 'approve' || tx.method?.toLowerCase() === 'approveall' || tx.method?.toLowerCase() === 'setapprovalforall'
  );

  return (
    <div className="space-y-6">
      {/* Security Info */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Token Approval Security</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Review and manage your token approvals. Connect your wallet to revoke any unwanted approvals.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
                  <Lock className="w-4 h-4" />
                  Connect Wallet to Revoke
                </Button>
                <a
                  href="https://testnet-explorer.simplechain.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="w-3.5 h-3.5" />
                    View on Explorer
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approvals List */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-500" />
            Token Approvals
            <Badge variant="secondary" className="text-xs">{approveTxs.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {approveTxs.length > 0 ? (
            <div className="space-y-2">
              {approveTxs.map((tx) => (
                <div key={tx.hash} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] h-5 bg-amber-500/10 text-amber-500 border-amber-500/30">
                        {tx.method}
                      </Badge>
                      <a
                        href={`https://testnet-explorer.simplechain.com/tx/${tx.hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono hover:text-emerald-500 transition-colors"
                      >
                        {truncateAddress(tx.hash, 8)}
                      </a>
                    </div>
                    <span className="text-xs text-muted-foreground">{timeAgo(tx.timestamp)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    From: {truncateAddress(tx.from?.hash || '')} → To: {truncateAddress(tx.to?.hash || 'Contract Creation')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Shield className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm font-medium">No Token Approvals Found</p>
              <p className="text-xs mt-1">This wallet has no token approval transactions on SimpleChain Testnet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
