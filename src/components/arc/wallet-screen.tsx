'use client';

import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RefreshCw, Share2, Copy, Check, ExternalLink, Moon, Sun, Zap, Shield } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useWalletStore } from '@/store/wallet-store';
import { truncateAddress } from '@/lib/arc-utils';
import type { AddressDetails, Transaction, TokenTransfer, TokenBalance, NFTItem, AllToken } from '@/lib/arc-types';
import { WalletStatsTab } from './tabs/wallet-stats-tab';
import { PortfolioTab } from './tabs/portfolio-tab';
import { ApprovalsTab } from './tabs/approvals-tab';
import { SimulationsTab } from './tabs/simulations-tab';
import { TokensNftsTab } from './tabs/tokens-nfts-tab';
import { NetworkInfoTab } from './tabs/network-info-tab';

export function WalletScreen() {
  const { address, activeTab, setActiveTab, reset } = useWalletStore();
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const addressQuery = useQuery({
    queryKey: ['arc-address', address],
    queryFn: async () => {
      const res = await fetch(`/api/arc/address/${address}`);
      if (!res.ok) throw new Error('Failed to fetch address');
      const data = await res.json();
      return data as AddressDetails;
    },
    enabled: !!address,
  });

  const transactionsQuery = useQuery({
    queryKey: ['arc-transactions', address],
    queryFn: async () => {
      // Fetch all pages of transactions (API returns 50 per page)
      const allTransactions: Transaction[] = [];
      let pageParams: Record<string, string> | null = null;
      let pageCount = 0;
      const maxPages = 10; // Safety limit

      do {
        const queryParams = new URLSearchParams();
        if (pageParams) {
          Object.entries(pageParams).forEach(([k, v]) => queryParams.set(k, v));
        }
        const queryStr = queryParams.toString();
        const res = await fetch(`/api/arc/address/${address}/transactions${queryStr ? `?${queryStr}` : ''}`);
        if (!res.ok) throw new Error('Failed to fetch transactions');
        const data = await res.json();
        const items = (data.items || []) as Transaction[];
        allTransactions.push(...items);
        pageParams = data.next_page_params || null;
        pageCount++;
      } while (pageParams && pageCount < maxPages);

      return allTransactions;
    },
    enabled: !!address,
  });

  const tokenBalancesQuery = useQuery({
    queryKey: ['arc-token-balances', address],
    queryFn: async () => {
      const res = await fetch(`/api/arc/address/${address}/token-balances`);
      if (!res.ok) throw new Error('Failed to fetch token balances');
      const data = await res.json();
      // token-balances returns a flat array, other endpoints return {items: [...]}
      const items = Array.isArray(data) ? data : (data.items || []);
      return items as TokenBalance[];
    },
    enabled: !!address,
  });

  const tokenTransfersQuery = useQuery({
    queryKey: ['arc-token-transfers', address],
    queryFn: async () => {
      const allTransfers: TokenTransfer[] = [];
      let pageParams: Record<string, string> | null = null;
      let pageCount = 0;
      const maxPages = 10;

      do {
        const queryParams = new URLSearchParams();
        if (pageParams) {
          Object.entries(pageParams).forEach(([k, v]) => queryParams.set(k, v));
        }
        const queryStr = queryParams.toString();
        const res = await fetch(`/api/arc/address/${address}/token-transfers${queryStr ? `?${queryStr}` : ''}`);
        if (!res.ok) throw new Error('Failed to fetch token transfers');
        const data = await res.json();
        const items = (data.items || []) as TokenTransfer[];
        allTransfers.push(...items);
        pageParams = data.next_page_params || null;
        pageCount++;
      } while (pageParams && pageCount < maxPages);

      return allTransfers;
    },
    enabled: !!address,
  });

  const nftsQuery = useQuery({
    queryKey: ['arc-nfts', address],
    queryFn: async () => {
      const res = await fetch(`/api/arc/address/${address}/nft`);
      if (!res.ok) throw new Error('Failed to fetch NFTs');
      const data = await res.json();
      return (data.items || []) as NFTItem[];
    },
    enabled: !!address,
  });

  const allTokensQuery = useQuery({
    queryKey: ['arc-tokens', address],
    queryFn: async () => {
      const res = await fetch(`/api/arc/address/${address}/tokens`);
      if (!res.ok) throw new Error('Failed to fetch tokens');
      const data = await res.json();
      return (data.items || []) as AllToken[];
    },
    enabled: !!address,
  });

  const handleCopy = useCallback(() => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [address]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    Promise.all([
      addressQuery.refetch(),
      transactionsQuery.refetch(),
      tokenBalancesQuery.refetch(),
      tokenTransfersQuery.refetch(),
      nftsQuery.refetch(),
      allTokensQuery.refetch(),
    ]).finally(() => setIsRefreshing(false));
  }, [addressQuery, transactionsQuery, tokenBalancesQuery, tokenTransfersQuery, nftsQuery, allTokensQuery]);

  const isLoading = addressQuery.isLoading || transactionsQuery.isLoading;

  const tabLabels = [
    { value: 'stats', label: 'Wallet Stats' },
    { value: 'portfolio', label: 'Portfolio' },
    { value: 'approvals', label: 'Approvals' },
    { value: 'simulations', label: 'Simulations' },
    { value: 'tokens-nfts', label: 'Tokens & NFTs' },
    { value: 'network-info', label: 'Network Info' },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={reset} className="shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <Badge variant="secondary" className="gap-1 text-xs shrink-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Arc Testnet
              </Badge>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="rounded-full"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Wallet Address Bar */}
          <div className="pb-3 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-sm font-mono">{truncateAddress(address, 6)}</span>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
            <div className="flex items-center gap-1">
              <a
                href={`https://testnet.arcscan.app/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                  <ExternalLink className="w-3 h-3" />
                  Explorer
                </Button>
              </a>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs gap-1"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                <Share2 className="w-3 h-3" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="sticky top-[104px] sm:top-[104px] z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
            <TabsList className="w-full flex h-auto p-1 bg-transparent gap-0.5 overflow-x-auto custom-scrollbar">
              {tabLabels.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="data-[state=active]:bg-emerald-500/15 data-[state=active]:text-emerald-600 dark:data-[state=active]:text-emerald-400 text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap rounded-lg transition-all"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="h-32 rounded-xl bg-muted/50 animate-pulse" />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'stats' && (
                <WalletStatsTab
                  addressDetails={addressQuery.data || null}
                  transactions={transactionsQuery.data || []}
                  tokenTransfers={tokenTransfersQuery.data || []}
                  tokenBalances={tokenBalancesQuery.data || []}
                  nfts={nftsQuery.data || []}
                  allTokens={allTokensQuery.data || []}
                />
              )}
              {activeTab === 'portfolio' && (
                <PortfolioTab
                  tokenBalances={tokenBalancesQuery.data || []}
                  nfts={nftsQuery.data || []}
                  allTokens={allTokensQuery.data || []}
                  addressDetails={addressQuery.data || null}
                />
              )}
              {activeTab === 'approvals' && (
                <ApprovalsTab transactions={transactionsQuery.data || []} tokenTransfers={tokenTransfersQuery.data || []} />
              )}
              {activeTab === 'simulations' && (
                <SimulationsTab
                  transactions={transactionsQuery.data || []}
                  tokenTransfers={tokenTransfersQuery.data || []}
                  addressDetails={addressQuery.data || null}
                />
              )}
              {activeTab === 'tokens-nfts' && (
                <TokensNftsTab
                  tokenBalances={tokenBalancesQuery.data || []}
                  nfts={nftsQuery.data || []}
                  allTokens={allTokensQuery.data || []}
                />
              )}
              {activeTab === 'network-info' && <NetworkInfoTab />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-xs gradient-text font-medium">Arc Stats Checker</span>
          </div>
          <p className="text-xs text-muted-foreground">Chain ID: 5042002 • Data from Arcscan</p>
        </div>
      </footer>
    </div>
  );
}
