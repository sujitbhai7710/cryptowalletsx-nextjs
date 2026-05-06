'use client';

import { motion } from 'framer-motion';
import { Droplets, ArrowRight, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const airdrops = [
  { name: 'Meteora', chain: 'SOL', badge: 'ACTIVE' as const },
  { name: 'LINEA', chain: 'EVM', badge: 'ACTIVE' as const },
  { name: 'Zora', chain: 'EVM', badge: 'NEW' as const },
  { name: 'Optimism #5', chain: 'OP', badge: 'ACTIVE' as const },
  { name: 'Optimism #4', chain: 'OP', badge: 'ACTIVE' as const },
];

const badgeStyles = {
  ACTIVE: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  NEW: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

export function AirdropsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Active Airdrops</h2>
            <p className="text-sm text-muted-foreground">Live airdrops you don&apos;t want to miss</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {airdrops.map((airdrop) => (
          <motion.div key={airdrop.name} variants={item}>
            <Card className="glass-card bg-card/60 border-border/40 card-hover-lift group">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{airdrop.name}</h3>
                      <p className="text-xs text-muted-foreground">{airdrop.chain}</p>
                    </div>
                  </div>
                  <Badge className={`text-[10px] font-bold border ${badgeStyles[airdrop.badge]}`}>
                    {airdrop.badge}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-cyan-500 transition-colors">
                  <span>Check eligibility</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
