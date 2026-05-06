'use client';

import { motion } from 'framer-motion';
import { 
  Shield, Droplets, GitBranch, UserSearch, Coins, Activity, 
  ArrowRight, ExternalLink 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const tools = [
  {
    icon: Shield,
    name: 'Arc Testnet Stats',
    description: 'Comprehensive Arc testnet wallet analytics with real-time data',
    status: 'LIVE' as const,
    href: '/arc',
    gradient: 'from-cyan-500 to-teal-600',
    glowColor: 'cyan',
  },
  {
    icon: Droplets,
    name: 'SimpleChain Stats',
    description: 'Comprehensive SimpleChain testnet wallet analytics with real-time data',
    status: 'LIVE' as const,
    href: '/simplechain',
    gradient: 'from-emerald-500 to-green-600',
    glowColor: 'emerald',
  },
  {
    icon: GitBranch,
    name: 'Bridge Analytics',
    description: 'Cross-chain bridge activity and volume tracking',
    status: 'COMING SOON' as const,
    href: '#',
    gradient: 'from-violet-500 to-purple-600',
    glowColor: 'violet',
  },
  {
    icon: UserSearch,
    name: 'Wallet Profiler',
    description: 'Deep wallet analysis with risk scoring and patterns',
    status: 'COMING SOON' as const,
    href: '#',
    gradient: 'from-amber-500 to-orange-600',
    glowColor: 'amber',
  },
  {
    icon: Coins,
    name: 'Token Explorer',
    description: 'Token metrics, holders, and transfer analysis',
    status: 'COMING SOON' as const,
    href: '#',
    gradient: 'from-emerald-500 to-green-600',
    glowColor: 'emerald',
  },
  {
    icon: Activity,
    name: 'DeFi Monitor',
    description: 'Track DeFi positions, yields, and protocol health',
    status: 'COMING SOON' as const,
    href: '#',
    gradient: 'from-sky-500 to-blue-600',
    glowColor: 'sky',
  },
];

const statusStyles = {
  LIVE: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  'COMING SOON': 'bg-amber-500/15 text-amber-500 border-amber-500/30',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ToolsGrid() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="gradient-text">Powerful Tools</span>
            <span className="text-foreground"> at Your Fingertips</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to analyze, track, and optimize your on-chain activity.
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {tools.map((tool) => (
          <motion.div key={tool.name} variants={item}>
            <Link href={tool.href} className="block group">
              <Card className="glass-card bg-card/60 border-border/40 card-hover-lift glow-border h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center shadow-lg`}>
                      <tool.icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge className={`text-[10px] font-bold border ${statusStyles[tool.status]}`}>
                      {tool.status}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all">{tool.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{tool.description}</p>
                  <div className="flex items-center gap-1 text-sm font-medium gradient-text opacity-0 group-hover:opacity-100 transition-opacity">
                    {tool.status === 'LIVE' ? 'Open Tool' : 'Coming Soon'}
                    {tool.status === 'LIVE' ? (
                      <ArrowRight className="w-4 h-4" />
                    ) : (
                      <ExternalLink className="w-3.5 h-3.5" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
