'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Coins, Palette, Search } from 'lucide-react';
import type { TokenBalance, NFTItem, AllToken } from '@/lib/arc-types';
import { weiToNative, truncateAddress } from '@/lib/arc-utils';

interface Props {
  tokenBalances: TokenBalance[];
  nfts: NFTItem[];
  allTokens: AllToken[];
}

export function TokensNftsTab({ tokenBalances, nfts, allTokens }: Props) {
  const [subTab, setSubTab] = useState<'tokens' | 'nfts'>('tokens');
  const [search, setSearch] = useState('');

  const erc20Tokens = allTokens.filter(t => t.token.type === 'ERC-20');
  const nftItems = allTokens.filter(t => t.token.type === 'ERC-721' || t.token.type === 'ERC-1155');

  const filteredTokens = useMemo(() => {
    if (!search) return erc20Tokens;
    return erc20Tokens.filter(t =>
      (t.token.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (t.token.symbol || '').toLowerCase().includes(search.toLowerCase())
    );
  }, [erc20Tokens, search]);

  return (
    <div className="space-y-6">
      {/* Token Balances Header */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Coins className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Token Balances</h3>
                <p className="text-sm text-muted-foreground">{erc20Tokens.length} tokens • {nfts.length} NFTs</p>
              </div>
            </div>
          </div>

          {/* Sub-tabs */}
          <div className="flex gap-1 mb-4">
            <Button
              variant={subTab === 'tokens' ? 'secondary' : 'ghost'}
              size="sm"
              className={`text-xs ${subTab === 'tokens' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`}
              onClick={() => setSubTab('tokens')}
            >
              <Coins className="w-3.5 h-3.5 mr-1" />
              Tokens ({erc20Tokens.length})
            </Button>
            <Button
              variant={subTab === 'nfts' ? 'secondary' : 'ghost'}
              size="sm"
              className={`text-xs ${subTab === 'nfts' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : ''}`}
              onClick={() => setSubTab('nfts')}
            >
              <Palette className="w-3.5 h-3.5 mr-1" />
              NFTs ({nfts.length})
            </Button>
          </div>

          {/* Search */}
          {subTab === 'tokens' && (
            <div className="relative mb-4">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tokens..."
                className="h-8 pl-8 text-xs"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tokens List */}
      {subTab === 'tokens' && (
        <Card className="glass-card bg-card/60 border-border/40">
          <CardContent className="p-4">
            <div className="space-y-2">
              {filteredTokens.map((token) => (
                <div key={token.token.address_hash} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    {token.token.icon_url ? (
                      <img src={token.token.icon_url} alt={token.token.symbol || ''} className="w-5 h-5 rounded-full" />
                    ) : (
                      <Coins className="w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{token.token.name || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground">
                      {token.token.symbol} • {token.token.holders_count || 0} holders
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold">{weiToNative(token.value, parseInt(token.token.decimals || '18'))}</p>
                    <Badge variant="outline" className="text-[10px] h-4">{token.token.type}</Badge>
                  </div>
                </div>
              ))}
              {filteredTokens.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Coins className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">{search ? 'No tokens match your search' : 'No tokens found'}</p>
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
                    {nft.image_url ? (
                      <img src={nft.image_url} alt={nft.token.name || 'NFT'} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Palette className="w-8 h-8 text-muted-foreground/30" />
                    )}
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
    </div>
  );
}
