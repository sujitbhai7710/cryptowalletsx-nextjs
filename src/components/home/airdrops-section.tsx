'use client';

import { motion } from 'framer-motion';
import { Droplets, ArrowRight, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const airdrops = [
  { name: 'Meteora', chain: 'SOL', token: 'MET', status: 'ACTIVE' as const, description: 'Meteora TGE Airdrop - Dynamic Liquidity Pools on Solana' },
  { name: 'LINEA', chain: 'EVM', token: 'LINEA', status: 'CONCLUDED' as const, description: 'LINEA blockchain airdrop - Token launched 2025' },
  { name: 'Zora', chain: 'EVM', token: 'ZORA', status: 'CONCLUDED' as const, description: 'Zora token airdrop - Token launched 2025' },
  { name: 'Optimism #5', chain: 'OP', token: 'OP', status: 'CONCLUDED' as const, description: 'Optimism 5th airdrop round - Distributed late 2024' },
  { name: 'LayerZero', chain: 'Multi', token: 'ZRO', status: 'CONCLUDED' as const, description: 'LayerZero protocol airdrop - June 2024' },
  { name: 'Grass', chain: 'SOL', token: 'GRASS', status: 'CONCLUDED' as const, description: 'Grass network airdrop - September 2024' },
];

const statusStyles = {
  ACTIVE: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  CONCLUDED: 'bg-slate-500/15 text-slate-400 border-slate-400/30',
};

const statusIcons = {
  ACTIVE: Sparkles,
  CONCLUDED: CheckCircle2,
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
  const activeAirdrops = airdrops.filter(a => a.status === 'ACTIVE');
  const concludedAirdrops = airdrops.filter(a => a.status === 'CONCLUDED');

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
            <h2 className="text-2xl font-bold">Airdrop Tracker</h2>
            <p className="text-sm text-muted-foreground">Check eligibility for past and current airdrops</p>
          </div>
        </div>
      </motion.div>

      {/* Active Airdrops */}
      {activeAirdrops.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-emerald-500 mb-4 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Active — Still Claimable
          </h3>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {activeAirdrops.map((airdrop) => {
              const StatusIcon = statusIcons[airdrop.status];
              return (
                <motion.div key={airdrop.name} variants={item}>
                  <Card className="glass-card bg-card/60 border-border/40 card-hover-lift border-emerald-500/20 group">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                            <StatusIcon className="w-5 h-5 text-emerald-500" />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm">{airdrop.name}</h3>
                            <p className="text-xs text-muted-foreground">{airdrop.chain} • {airdrop.token}</p>
                          </div>
                        </div>
                        <Badge className={`text-[10px] font-bold border ${statusStyles[airdrop.status]}`}>
                          {airdrop.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{airdrop.description}</p>
                      <div className="flex items-center gap-1 text-xs text-emerald-500 group-hover:text-emerald-400 transition-colors">
                        <span>Check eligibility</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}

      {/* Concluded Airdrops */}
      <div>
        <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Concluded — Claim Period Ended
        </h3>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {concludedAirdrops.map((airdrop) => {
            const StatusIcon = statusIcons[airdrop.status];
            return (
              <motion.div key={airdrop.name} variants={item}>
                <Card className="glass-card bg-card/40 border-border/30 card-hover-lift opacity-75 hover:opacity-100 transition-opacity group">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-500/10 to-slate-400/10 flex items-center justify-center">
                          <StatusIcon className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm">{airdrop.name}</h3>
                          <p className="text-xs text-muted-foreground">{airdrop.chain} • {airdrop.token}</p>
                        </div>
                      </div>
                      <Badge className={`text-[10px] font-bold border ${statusStyles[airdrop.status]}`}>
                        {airdrop.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{airdrop.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>Claim period ended</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
