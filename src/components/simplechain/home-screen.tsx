'use client';

import { motion } from 'framer-motion';
import { Search, Shield, Zap, Globe, ArrowRight, Copy, Check, ExternalLink, Moon, Sun, Activity, Wallet, Coins, BarChart3, ArrowLeft, Clock, Gauge } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useWalletStore } from '@/store/wallet-store';
import { getSimpleChainNetworkInfo } from '@/lib/simplechain-utils';
import { isValidEvmAddress } from '@/lib/arc-utils';
import Link from 'next/link';

const networkInfo = getSimpleChainNetworkInfo();

const sampleAddresses = [
  '0xc02D33ACAf90CcC6fd58bA45A00138E9fdf11713',
  '0x384Cdd0FD78E7f2A4948aafA3d302040ABB52c03',
];

export function HomeScreen() {
  const [inputAddress, setInputAddress] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const { setAddress } = useWalletStore();
  const { theme, setTheme } = useTheme();

  const handleScan = () => {
    const addr = inputAddress.trim();
    if (!addr) {
      setError('Please enter a wallet address');
      return;
    }
    if (!isValidEvmAddress(addr)) {
      setError('Invalid EVM address format. Must start with 0x and be 42 characters.');
      return;
    }
    setError('');
    setAddress(addr);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">SimpleChain Stats</span>
            <Badge variant="secondary" className="hidden sm:flex gap-1 text-xs">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Testnet
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 mesh-gradient" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-emerald-500/8 to-green-500/8 rounded-full blur-3xl" />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/15">
                <Shield className="w-3 h-3 mr-1" />
                Chain ID: {networkInfo.chainId}
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
                <span className="gradient-text">SimpleChain Testnet</span>
                <br />
                <span className="text-foreground">Stats Checker</span>
              </h1>

              <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10">
                Comprehensive blockchain wallet analytics for the SimpleChain Testnet network.
                Track transactions, tokens, NFTs, and more.
              </p>

              {/* Search Input */}
              <div className="max-w-xl mx-auto">
                <div className="flex gap-2 p-2 bg-card border border-border/50 rounded-2xl shadow-lg shadow-emerald-500/5 backdrop-blur-xl">
                  <Input
                    value={inputAddress}
                    onChange={(e) => {
                      setInputAddress(e.target.value);
                      setError('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                    placeholder="Enter Address (0x...)"
                    className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
                  />
                  <Button
                    onClick={handleScan}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-6 rounded-xl shadow-md shadow-emerald-500/25"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Scan
                  </Button>
                </div>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-destructive text-sm mt-2"
                  >
                    {error}
                  </motion.p>
                )}
              </div>

              {/* Sample Addresses */}
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="text-xs text-muted-foreground mr-1 self-center">Try:</span>
                {sampleAddresses.map((addr) => (
                  <button
                    key={addr}
                    onClick={() => {
                      setInputAddress(addr);
                      setAddress(addr);
                    }}
                    className="text-xs px-3 py-1.5 rounded-full bg-secondary/80 hover:bg-secondary text-secondary-foreground transition-colors font-mono"
                  >
                    {addr.slice(0, 8)}...{addr.slice(-4)}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: Globe, label: 'Network', value: 'SimpleChain Testnet', color: 'text-emerald-500' },
              { icon: Coins, label: 'Native Currency', value: 'SRW', color: 'text-green-500' },
              { icon: Wallet, label: 'Chain ID', value: '1913', color: 'text-emerald-500' },
              { icon: BarChart3, label: 'Wallet Type', value: 'EVM', color: 'text-amber-500' },
            ].map((stat) => (
              <Card key={stat.label} className="glass-card bg-card/60 border-border/40 card-hover-lift">
                <CardContent className="p-4 sm:p-6 text-center">
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                  <p className="font-bold text-sm sm:text-base">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </section>

        {/* Network Information */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              Network Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* RPC Endpoints */}
              <Card className="glass-card bg-card/60 border-border/40">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-500" />
                    RPC Endpoints
                  </h3>
                  <div className="space-y-3">
                    {networkInfo.rpcEndpoints.map((rpc) => (
                      <div key={rpc} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 group">
                        <code className="text-xs flex-1 font-mono break-all text-muted-foreground group-hover:text-foreground transition-colors">
                          {rpc}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 shrink-0"
                          onClick={() => handleCopy(rpc)}
                        >
                          {copied === rpc ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="glass-card bg-card/60 border-border/40">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-emerald-500" />
                    Quick Links
                  </h3>
                  <div className="space-y-3">
                    <a
                      href={networkInfo.blockExplorer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-emerald-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Block Explorer</p>
                        <p className="text-xs text-muted-foreground">{networkInfo.blockExplorer}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </a>
                    <a
                      href="https://simplechain.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <Globe className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Official Website</p>
                        <p className="text-xs text-muted-foreground">simplechain.com</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </a>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Shield className="w-4 h-4 text-amber-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Chain Specs</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> ~855ms</span>
                          <span className="flex items-center gap-1"><Gauge className="w-3 h-3" /> 1 Gwei</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-medium gradient-text">SimpleChain Stats Checker</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built for SimpleChain Testnet • Chain ID: {networkInfo.chainId} • Data from SimpleChain Explorer
          </p>
        </div>
      </footer>
    </div>
  );
}
