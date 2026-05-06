'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Check, ExternalLink, Globe, Shield, Coins, Link2, Server, Wrench, Droplets } from 'lucide-react';
import { getNetworkInfo } from '@/lib/arc-utils';

const networkInfo = getNetworkInfo();

export function NetworkInfoTab() {
  const [copied, setCopied] = useState('');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  const CopyButton = ({ text }: { text: string }) => (
    <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => handleCopy(text)}>
      {copied === text ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
    </Button>
  );

  return (
    <div className="space-y-6">
      {/* Network Details */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-500" />
            Network Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { icon: Shield, label: 'Chain ID', value: networkInfo.chainId, color: 'text-emerald-500' },
              { icon: Globe, label: 'Network Name', value: networkInfo.networkName, color: 'text-teal-500' },
              { icon: Coins, label: 'Native Currency', value: networkInfo.nativeCurrency, color: 'text-amber-500' },
              { icon: Link2, label: 'Wallet Type', value: networkInfo.walletType, color: 'text-blue-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <div className={`w-8 h-8 rounded-lg bg-secondary flex items-center justify-center`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold">{item.value}</p>
                </div>
                <CopyButton text={item.value} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* RPC Endpoints */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-500" />
            RPC Endpoints
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {networkInfo.rpcEndpoints.map((rpc, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-cyan-500">{i + 1}</span>
                </div>
                <code className="text-xs flex-1 font-mono break-all text-muted-foreground">{rpc}</code>
                <CopyButton text={rpc} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-purple-500" />
            Quick Links
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <a
              href={networkInfo.blockExplorer}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <ExternalLink className="w-4 h-4 text-purple-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Block Explorer</p>
                <p className="text-xs text-muted-foreground">{networkInfo.blockExplorer}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
            <a
              href="https://arc.network"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Official Website</p>
                <p className="text-xs text-muted-foreground">arc.network</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Available Features */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Wrench className="w-4 h-4 text-orange-500" />
            Available Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {networkInfo.features.map((feature) => (
              <div key={feature.name} className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors text-center">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center mx-auto mb-2">
                  <Wrench className="w-4 h-4 text-orange-500" />
                </div>
                <p className="text-sm font-medium">{feature.name}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{feature.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Testnet Faucets */}
      <Card className="glass-card bg-card/60 border-border/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            Testnet Faucets
          </CardTitle>
        </CardHeader>
        <CardContent>
          <a
            href={networkInfo.faucet}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-blue-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Circle Faucet</p>
              <p className="text-xs text-muted-foreground">{networkInfo.faucet}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
