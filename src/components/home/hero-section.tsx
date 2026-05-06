'use client';

import { motion } from 'framer-motion';
import { Search, Zap } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const tools = [
  { name: 'Arc Testnet Stats', path: '/arc', keywords: ['arc', 'testnet', 'wallet', 'stats', 'analytics', 'score', 'usdc'] },
  { name: 'Airdrop Tracker', path: '#', keywords: ['airdrop', 'claim', 'token', 'free', 'reward'] },
  { name: 'Bridge Analytics', path: '#', keywords: ['bridge', 'cross-chain', 'transfer', 'l2'] },
  { name: 'Wallet Profiler', path: '#', keywords: ['wallet', 'profile', 'risk', 'analysis', 'score'] },
  { name: 'Token Explorer', path: '#', keywords: ['token', 'price', 'holder', 'volume', 'market'] },
  { name: 'DeFi Monitor', path: '#', keywords: ['defi', 'yield', 'tvl', 'protocol', 'farm', 'stake'] },
];

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return tools.filter(tool =>
      tool.name.toLowerCase().includes(q) ||
      tool.keywords.some(k => k.includes(q))
    );
  }, [searchQuery]);

  const handleSelect = (path: string) => {
    setSearchQuery('');
    if (path !== '#') {
      router.push(path);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && filteredTools.length > 0) {
      const idx = selectedIndex >= 0 ? selectedIndex : 0;
      handleSelect(filteredTools[idx].path);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, filteredTools.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Escape') {
      setSearchQuery('');
      setSelectedIndex(-1);
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 mesh-gradient animated-gradient-bg" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-gradient-to-r from-cyan-500/8 to-teal-500/8 rounded-full blur-3xl" />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-16 h-16 border border-cyan-500/20 rounded-lg float-animation rotate-45" />
        <div className="absolute top-40 right-[15%] w-12 h-12 border border-teal-500/20 rounded-full float-slow-animation" />
        <div className="absolute bottom-32 left-[20%] w-8 h-8 bg-cyan-500/10 rounded-md float-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute top-60 left-[60%] w-10 h-10 border border-rose-500/15 rounded-full float-slow-animation" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-48 right-[25%] w-6 h-6 bg-teal-500/10 rounded-sm rotate-45 float-animation" style={{ animationDelay: '3s' }} />
        <div className="absolute top-32 left-[40%] w-4 h-4 bg-cyan-500/15 rounded-full float-slow-animation" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Brand badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
          >
            <Zap className="w-4 h-4 text-cyan-500" />
            <span className="text-sm font-medium gradient-text">CryptoWalletsX</span>
          </motion.div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text">Your Multi-Chain</span>
            <br />
            <span className="text-foreground">Analytics Powerhouse</span>
          </h1>

          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-12">
            Deep wallet analytics, airdrop tracking, and cross-chain insights — all in one place.
          </p>

          {/* Tool search bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="flex gap-2 p-2 bg-card/80 border border-border/50 rounded-2xl shadow-lg shadow-cyan-500/5 backdrop-blur-xl">
                <Input
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedIndex(-1);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search tools... (e.g., Arc, Airdrop, DeFi)"
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
                />
                <Button
                  onClick={() => {
                    if (filteredTools.length > 0) handleSelect(filteredTools[0].path);
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white px-6 rounded-xl shadow-md shadow-cyan-500/25"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>

              {/* Search results dropdown */}
              {filteredTools.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 rounded-xl shadow-xl backdrop-blur-xl overflow-hidden z-50"
                >
                  {filteredTools.map((tool, idx) => (
                    <button
                      key={tool.name}
                      onClick={() => handleSelect(tool.path)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full text-left px-4 py-3 flex items-center justify-between transition-colors ${
                        idx === selectedIndex ? 'bg-cyan-500/10' : 'hover:bg-secondary/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center">
                          <Zap className="w-4 h-4 text-cyan-500" />
                        </div>
                        <div>
                          <span className="text-sm font-medium">{tool.name}</span>
                          <div className="flex gap-1 mt-0.5">
                            {tool.keywords.slice(0, 3).map(k => (
                              <span key={k} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary/60 text-muted-foreground">
                                {k}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium ${tool.path !== '#' ? 'text-cyan-500' : 'text-amber-500'}`}>
                        {tool.path !== '#' ? 'LIVE' : 'SOON'}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Quick stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10"
          >
            {[
              { value: '116+', label: 'Chains' },
              { value: '6', label: 'Tools' },
              { value: 'Real-time', label: 'Data' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
