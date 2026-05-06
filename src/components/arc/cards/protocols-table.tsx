'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe, Search, AlertTriangle } from 'lucide-react';
import type { Transaction } from '@/lib/arc-types';
import { truncateAddress, timeAgo } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
  address: string;
}

const categories = ['All', 'DEX', 'Lending', 'Bridge', 'Yield', 'NFT', 'Deploy', 'Other'] as const;

export function ProtocolsTable({ transactions, address }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const protocols = useMemo(() => {
    const addr = address.toLowerCase();
    const contractMap = new Map<string, { hash: string; interactions: number; lastActivity: string; name: string }>();

    transactions.forEach(tx => {
      const fromContract = tx.from?.is_contract ? tx.from.hash.toLowerCase() : null;
      const toContract = tx.to?.is_contract ? tx.to.hash.toLowerCase() : null;

      [fromContract, toContract].forEach(contract => {
        if (contract && contract !== addr) {
          const existing = contractMap.get(contract);
          if (existing) {
            existing.interactions++;
            if (tx.timestamp > existing.lastActivity) {
              existing.lastActivity = tx.timestamp;
            }
          } else {
            contractMap.set(contract, {
              hash: contract,
              interactions: 1,
              lastActivity: tx.timestamp,
              name: truncateAddress(contract, 6),
            });
          }
        }
      });
    });

    return Array.from(contractMap.values()).sort((a, b) => b.interactions - a.interactions);
  }, [transactions, address]);

  const filteredProtocols = useMemo(() => {
    return protocols.filter(p => {
      const matchesSearch = search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.hash.includes(search.toLowerCase());
      return matchesSearch;
    });
  }, [protocols, search]);

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Globe className="w-4 h-4 text-orange-500" />
          Protocols
        </CardTitle>
        <p className="text-xs text-muted-foreground">Dapp interactions and protocol usage</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="text-xs text-amber-600 dark:text-amber-400">Protocol data may be limited on testnet. Interactions are based on contract addresses found in transactions.</p>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Dapp..."
              className="h-8 pl-8 text-xs"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-32 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat} className="text-xs">{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden">
          <div className="grid grid-cols-[1fr_100px_120px] gap-2 p-2 bg-secondary/50 text-xs font-medium text-muted-foreground">
            <span>NAME</span>
            <span className="text-center">INTERACTIONS</span>
            <span className="text-right">LAST ACTIVITY</span>
          </div>
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {filteredProtocols.length > 0 ? filteredProtocols.map((protocol) => (
              <div key={protocol.hash} className="grid grid-cols-[1fr_100px_120px] gap-2 p-2 border-t border-border/30 hover:bg-secondary/30 transition-colors items-center">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <Globe className="w-3 h-3 text-emerald-500" />
                  </div>
                  <a
                    href={`https://testnet.arcscan.app/address/${protocol.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono hover:text-emerald-500 transition-colors truncate"
                  >
                    {protocol.name}
                  </a>
                </div>
                <span className="text-xs text-center">{protocol.interactions}</span>
                <span className="text-xs text-right text-muted-foreground">{timeAgo(protocol.lastActivity)}</span>
              </div>
            )) : (
              <div className="p-6 text-center text-muted-foreground">
                <Globe className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-xs">No protocols found</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
