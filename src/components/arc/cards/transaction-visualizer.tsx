'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import type { Transaction, ChartType } from '@/lib/arc-types';
import { getTransactionCalendarData } from '@/lib/arc-utils';

interface Props {
  transactions: Transaction[];
}

const chartTypes: { value: ChartType; label: string }[] = [
  { value: 'bar', label: 'Bar' },
  { value: 'line', label: 'Line' },
  { value: 'area', label: 'Area' },
  { value: 'pie', label: 'Pie' },
  { value: 'network', label: 'Network' },
  { value: 'heatmap', label: 'Heatmap' },
];

const COLORS = ['#34d399', '#2dd4bf', '#22d3ee', '#38bdf8', '#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#f472b6', '#fb7185'];

export function TransactionVisualizer({ transactions }: Props) {
  const [chartType, setChartType] = useState<ChartType>('heatmap');

  const monthlyData = useMemo(() => {
    const months: Record<string, number> = {};
    transactions.forEach(tx => {
      const date = new Date(tx.timestamp);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      months[key] = (months[key] || 0) + 1;
    });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({ month, count }));
  }, [transactions]);

  const methodData = useMemo(() => {
    const methods: Record<string, number> = {};
    transactions.forEach(tx => {
      const method = tx.method || 'Unknown';
      methods[method] = (methods[method] || 0) + 1;
    });
    return Object.entries(methods)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)
      .map(([method, count]) => ({ method, count }));
  }, [transactions]);

  const calendarData = useMemo(() => getTransactionCalendarData(transactions), [transactions]);

  const yearlyStats = useMemo(() => {
    const year = new Date().getFullYear();
    const yearTxs = transactions.filter(tx => new Date(tx.timestamp).getFullYear() === year);
    const days = new Map<string, number>();
    yearTxs.forEach(tx => {
      const date = new Date(tx.timestamp);
      const key = `${date.getMonth() + 1}-${date.getDate()}`;
      days.set(key, (days.get(key) || 0) + 1);
    });
    let mostActiveDay = '';
    let mostActiveCount = 0;
    days.forEach((count, day) => {
      if (count > mostActiveCount) {
        mostActiveCount = count;
        mostActiveDay = day;
      }
    });
    return {
      total: yearTxs.length,
      activeDays: days.size,
      mostActiveDay,
      mostActiveCount,
    };
  }, [transactions]);

  const renderChart = () => {
    if (chartType === 'heatmap') {
      return <HeatmapCalendar calendarData={calendarData} />;
    }
    if (chartType === 'network') {
      return <NetworkView transactions={transactions} />;
    }
    if (chartType === 'bar') {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthlyData}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <YAxis tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="count" fill="#34d399" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    if (chartType === 'line') {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlyData}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <YAxis tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Line type="monotone" dataKey="count" stroke="#34d399" strokeWidth={2} dot={{ fill: '#34d399' }} />
          </LineChart>
        </ResponsiveContainer>
      );
    }
    if (chartType === 'area') {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={monthlyData}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <YAxis tick={{ fontSize: 11 }} stroke="currentColor" opacity={0.5} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="count" stroke="#34d399" strokeWidth={2} fill="url(#colorCount)" />
          </AreaChart>
        </ResponsiveContainer>
      );
    }
    if (chartType === 'pie') {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={methodData}
              dataKey="count"
              nameKey="method"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ method }) => method}
              labelLine={false}
            >
              {methodData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  return (
    <Card className="glass-card bg-card/60 border-border/40">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-purple-500" />
              Transaction Visualizer
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Interactive charts and network analysis</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {chartTypes.map((ct) => (
              <Button
                key={ct.value}
                variant={chartType === ct.value ? 'secondary' : 'ghost'}
                size="sm"
                className={`h-7 text-xs ${chartType === ct.value ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400' : ''}`}
                onClick={() => setChartType(ct.value)}
              >
                {ct.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {renderChart()}
        <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-border/30">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">This Year&apos;s Transactions</p>
            <p className="text-lg font-bold">{yearlyStats.total}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Active Days</p>
            <p className="text-lg font-bold">{yearlyStats.activeDays}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Most Active</p>
            <p className="text-lg font-bold">{yearlyStats.mostActiveCount} txns</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function HeatmapCalendar({ calendarData }: { calendarData: Map<string, number> }) {
  const year = new Date().getFullYear();
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);
  const weeks: { day: number; date: string; count: number }[][] = [];
  let currentWeek: { day: number; date: string; count: number }[] = [];

  const d = new Date(startDate);
  while (d.getDay() !== 0) d.setDate(d.getDate() - 1);

  while (d <= endDate) {
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    currentWeek.push({
      day: d.getDay(),
      date: dateStr,
      count: calendarData.get(dateStr) || 0,
    });
    if (d.getDay() === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    d.setDate(d.getDate() + 1);
  }
  if (currentWeek.length > 0) weeks.push(currentWeek);

  const maxCount = Math.max(...Array.from(calendarData.values()), 1);

  const getColor = (count: number) => {
    if (count === 0) return 'bg-muted/50';
    const intensity = count / maxCount;
    if (intensity <= 0.25) return 'bg-emerald-500/25';
    if (intensity <= 0.5) return 'bg-emerald-500/50';
    if (intensity <= 0.75) return 'bg-emerald-500/75';
    return 'bg-emerald-500';
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="w-full overflow-x-auto custom-scrollbar">
      <div className="min-w-[700px]">
        <div className="flex gap-1 mb-1 pl-8">
          {months.map((m, i) => (
            <span key={m} className="text-[9px] text-muted-foreground" style={{ width: `${100 / 12}%` }}>
              {m}
            </span>
          ))}
        </div>
        <div className="flex gap-[3px]">
          <div className="flex flex-col gap-[3px] mr-1 shrink-0">
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((day, i) => (
              <span key={i} className="text-[9px] text-muted-foreground h-[11px] leading-[11px]">
                {day}
              </span>
            ))}
          </div>
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {Array.from({ length: 7 }).map((_, di) => {
                const cell = week.find(c => c.day === di);
                const count = cell?.count || 0;
                return (
                  <div
                    key={di}
                    className={`w-[11px] h-[11px] rounded-[2px] heatmap-cell ${getColor(count)}`}
                    title={cell ? `${cell.date}: ${count} transactions` : ''}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NetworkView({ transactions }: { transactions: Transaction[] }) {
  const nodes = new Map<string, { label: string; type: string; x: number; y: number }>();
  const edges: { from: string; to: string; count: number }[] = [];
  const edgeMap = new Map<string, number>();

  const address = transactions[0]?.from?.hash?.toLowerCase() || '';

  transactions.slice(0, 50).forEach(tx => {
    const from = tx.from?.hash?.toLowerCase() || '';
    const to = tx.to?.hash?.toLowerCase() || '';
    if (!nodes.has(from)) {
      nodes.set(from, {
        label: from === address ? 'You' : `${from.slice(0, 6)}...`,
        type: from === address ? 'self' : tx.from?.is_contract ? 'contract' : 'wallet',
        x: 150 + Math.random() * 300,
        y: 50 + Math.random() * 200,
      });
    }
    if (to && !nodes.has(to)) {
      nodes.set(to, {
        label: to === address ? 'You' : `${to.slice(0, 6)}...`,
        type: to === address ? 'self' : tx.to?.is_contract ? 'contract' : 'wallet',
        x: 150 + Math.random() * 300,
        y: 50 + Math.random() * 200,
      });
    }
    if (to) {
      const key = `${from}-${to}`;
      edgeMap.set(key, (edgeMap.get(key) || 0) + 1);
    }
  });

  edgeMap.forEach((count, key) => {
    const [from, to] = key.split('-');
    edges.push({ from, to, count });
  });

  const nodeColors: Record<string, string> = {
    self: '#34d399',
    contract: '#818cf8',
    wallet: '#fbbf24',
  };

  return (
    <div className="w-full h-[250px] relative bg-muted/20 rounded-lg overflow-hidden">
      <svg width="100%" height="100%" viewBox="0 0 600 250">
        {edges.map((edge, i) => {
          const fromNode = nodes.get(edge.from);
          const toNode = nodes.get(edge.to);
          if (!fromNode || !toNode) return null;
          return (
            <line
              key={i}
              x1={fromNode.x} y1={fromNode.y}
              x2={toNode.x} y2={toNode.y}
              stroke="currentColor"
              strokeOpacity={0.15}
              strokeWidth={Math.min(edge.count * 0.5, 3)}
            />
          );
        })}
        {Array.from(nodes.entries()).map(([hash, node], i) => (
          <g key={i}>
            <circle
              cx={node.x} cy={node.y}
              r={node.type === 'self' ? 12 : 8}
              fill={nodeColors[node.type]}
              fillOpacity={0.8}
            />
            <text
              x={node.x} y={node.y + 20}
              textAnchor="middle"
              className="text-[8px] fill-muted-foreground"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
