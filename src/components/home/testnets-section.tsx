'use client';

import { motion } from 'framer-motion';
import { Globe, Radio } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const testnets = [
  { name: 'Arc Testnet', chainId: '5042002', status: 'LIVE' as const },
  { name: 'Base Sepolia', chainId: '84532', status: 'LIVE' as const },
  { name: 'OP Sepolia', chainId: '11155420', status: 'LIVE' as const },
  { name: 'Citrea Testnet', chainId: '5115', status: 'LIVE' as const },
  { name: 'SimpleChain Testnet', chainId: '1913', status: 'LIVE' as const },
  { name: 'Monad', chainId: '10143', status: 'COMING SOON' as const },
  { name: 'Zama', chainId: '—', status: 'COMING SOON' as const },
  { name: 'Fluent', chainId: '—', status: 'COMING SOON' as const },
  { name: 'Seismic Devnet', chainId: '—', status: 'COMING SOON' as const },
];

const statusStyles = {
  LIVE: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  'COMING SOON': 'bg-amber-500/15 text-amber-500 border-amber-500/30',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 },
};

export function TestnetsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Supported Testnets</h2>
            <p className="text-sm text-muted-foreground">Growing network coverage across testnet ecosystems</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
      >
        {testnets.map((testnet) => (
          <motion.div
            key={testnet.name}
            variants={item}
            className="flex items-center gap-3 p-4 rounded-xl bg-card/60 border border-border/40 glass-card card-hover-lift"
          >
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{testnet.name}</p>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground">ID: {testnet.chainId}</span>
                <Badge className={`text-[8px] font-bold border px-1 py-0 ${statusStyles[testnet.status]}`}>
                  {testnet.status}
                </Badge>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
