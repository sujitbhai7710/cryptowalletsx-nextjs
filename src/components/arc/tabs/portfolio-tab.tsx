'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { PieChart, Coins, Palette, TrendingUp, Eye, EyeOff, Wallet } from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { TokenBalance, NFTItem, AllToken, AddressDetails } from '@/lib/arc-types';
import { weiToNative, truncateAddress } from '@/lib/arc-utils';

interface Props {
  tokenBalances: TokenBalance[];
  nfts: NFTItem[];
  allTokens: AllToken[];
  addressDetails: AddressDetails | null;
}

const COLORS = ['#34d399', '#2dd4bf', '#22d3ee', '#38bdf8', '#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#f472b6', '#fb7185'];

export function PortfolioTab({ tokenBalances, nfts, allTokens, addressDetails }: Props) {
  const [subTab, setSubTab] = useState<'overview' | 'tokens' | 'nfts'>('overview');
  const [hideSpam, setHideSpam] = useState(false);

  const erc20Tokens = allTokens.filter(t => t.token.type === 'ERC-20');
  const nftItems = allTokens.filter(t => t.token.type === 'ERC-721' || t.token.type === 'ERC-1155');

  const balance = addressDetails?.coin_balance ? weiToNative(addressDetails.coin_balance) : '0';

  const pieData = erc20Tokens.slice(0, 8).map((t, i) => ({
    name: t.token.symbol || 'Unknown',
    value: parseFloat(weiToNative(t.value, parseInt(t.token.decimals || '18'))) || 0.01,
    color: COLORS[i % COLORS.length],
  }));

  if (pieData.length === 0) {
    pieData.push({ name: 'USDC', value: parseFloat(balance) || 0.01, color: '#34d399' });
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-sm text-muted-foreground flex items-center gap-2">
                <Wallet className="w-4 h-4" />
                Portfolio Overview
              </h3>
              <p className="text-3xl font-bold mt-2 gradient-text">{balance} USDC</p>
              <p className="text-sm text-muted-foreground mt-1">
                {erc20Tokens.length} Tokens • {nfts.length} NFTs
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Hide spam</span>
              <Switch checked={hideSpam} onCheckedChange={setHideSpam} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPie>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={50}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground">Top Holdings</h4>
              {erc20Tokens.slice(0, 5).map((token, i) => (
                <div key={token.token.address_hash} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: COLORS[i % COLORS.length] + '20' }}>
                    <Coins className="w-3 h-3" style={{ color: COLORS[i % COLORS.length] }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{token.token.symbol || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground">{token.token.name}</p>
                  </div>
                  <span className="text-sm font-semibold">{weiToNative(token.value, parseInt(token.token.decimals || '18'))}</span>
                </div>
              ))}
              {erc20Tokens.length === 0 && (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-emerald-500/20">
                    <Coins className="w-3 h-3 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">USDC</p>
                    <p className="text-xs text-muted-foreground">Native Currency</p>
                  </div>
                  <span className="text-sm font-semibold">{balance}</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sub-tabs */}
      <div className="flex gap-1">
        <Button variant={subTab === 'overview' ? 'secondary' : 'ghost'} size="sm" className={`text-xs ${subTab === 'overview' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`} onClick={() => setSubTab('overview')}>Overview</Button>
        <Button variant={subTab === 'tokens' ? 'secondary' : 'ghost'} size="sm" className={`text-xs ${subTab === 'tokens' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`} onClick={() => setSubTab('tokens')}>Tokens</Button>
        <Button variant={subTab === 'nfts' ? 'secondary' : 'ghost'} size="sm" className={`text-xs ${subTab === 'nfts' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`} onClick={() => setSubTab('nfts')}>NFTs</Button>
      </div>

      {/* Tokens List */}
      {subTab === 'tokens' && (
        <Card className="glass-card bg-card/60 border-border/40">
          <CardContent className="p-4">
            <div className="space-y-2">
              {erc20Tokens.map((token) => (
                <div key={token.token.address_hash} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Coins className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{token.token.name || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground">{token.token.symbol} • {token.token.holders_count || 0} holders</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{weiToNative(token.value, parseInt(token.token.decimals || '18'))}</p>
                    <p className="text-xs text-muted-foreground">{token.token.symbol}</p>
                  </div>
                </div>
              ))}
              {erc20Tokens.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Coins className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No ERC-20 tokens found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* NFTs List */}
      {subTab === 'nfts' && (
        <Card className="glass-card bg-card/60 border-border/40">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {nfts.map((nft) => (
                <div key={nft.id} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="w-full aspect-square rounded-lg bg-muted/50 flex items-center justify-center mb-2">
                    <Palette className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                  <p className="text-xs font-medium truncate">{nft.token.name || `NFT #${nft.token_id || nft.id}`}</p>
                  <p className="text-[10px] text-muted-foreground">{nft.token.symbol || nft.token_type}</p>
                  <Badge variant="outline" className="text-[10px] mt-1">{nft.token_type}</Badge>
                </div>
              ))}
              {nfts.length === 0 && (
                <div className="col-span-full text-center py-8 text-muted-foreground">
                  <Palette className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No NFTs found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Overview sub-tab shows nothing additional (already shown in overview card) */}
      {subTab === 'overview' && (
        <Card className="glass-card bg-card/60 border-border/40">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-secondary/30">
                <Coins className="w-5 h-5 mx-auto mb-2 text-emerald-500" />
                <p className="text-lg font-bold">{erc20Tokens.length}</p>
                <p className="text-xs text-muted-foreground">Tokens</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/30">
                <Palette className="w-5 h-5 mx-auto mb-2 text-pink-500" />
                <p className="text-lg font-bold">{nfts.length}</p>
                <p className="text-xs text-muted-foreground">NFTs</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/30">
                <TrendingUp className="w-5 h-5 mx-auto mb-2 text-teal-500" />
                <p className="text-lg font-bold">{balance.slice(0, 8)}</p>
                <p className="text-xs text-muted-foreground">USDC Balance</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/30">
                <PieChart className="w-5 h-5 mx-auto mb-2 text-purple-500" />
                <p className="text-lg font-bold">{allTokens.length}</p>
                <p className="text-xs text-muted-foreground">Total Assets</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
