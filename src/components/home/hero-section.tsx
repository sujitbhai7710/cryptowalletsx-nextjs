'use client';

import { motion } from 'framer-motion';
import { Search, Zap } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { isValidEvmAddress } from '@/lib/arc-utils';

export function HeroSection() {
  const [searchAddress, setSearchAddress] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    const addr = searchAddress.trim();
    if (!addr) {
      setError('Please enter a wallet address');
      return;
    }
    if (!isValidEvmAddress(addr)) {
      setError('Invalid EVM address format. Must start with 0x and be 42 characters.');
      return;
    }
    setError('');
    router.push(`/arc?address=${addr}`);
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
            <span className="text-sm font-medium gradient-text">ChainScope</span>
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

          {/* Search bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2 p-2 bg-card/80 border border-border/50 rounded-2xl shadow-lg shadow-cyan-500/5 backdrop-blur-xl">
              <Input
                value={searchAddress}
                onChange={(e) => {
                  setSearchAddress(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Enter any wallet address to analyze..."
                className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
              />
              <Button
                onClick={handleSearch}
                className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white px-6 rounded-xl shadow-md shadow-cyan-500/25"
              >
                <Search className="w-4 h-4 mr-2" />
                Analyze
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
