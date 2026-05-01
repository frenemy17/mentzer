'use client';

import { useProgress } from '@/hooks/useProgress';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

export default function ProgressPage() {
  const { sets, loading, getAestheticData } = useProgress();

  const aestheticData = getAestheticData();

  const volumeByDate = sets.reduce((acc, set) => {
    const date = set.logged_at;
    acc[date] = (acc[date] || 0) + (set.volume || 0);
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(volumeByDate).map(([date, volume]) => ({
    date: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    volume
  })).slice(-14);

  if (loading) return <div className="p-8 text-[var(--muted)] animate-pulse">Analyzing aesthetic data...</div>;

  return (
    <div className="animate-fadein">
      <header className="mb-8">
        <h1 className="font-display text-5xl md:text-6xl tracking-wider leading-none">PROGRESS</h1>
        <p className="text-[11px] text-[var(--muted)] tracking-widest mt-1 uppercase">Aesthetic Proportions & Volume Trends</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* RADAR CHART */}
        <div className="card">
          <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase mb-6 text-center">V-Taper & Aesthetic Balance</div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={aestheticData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: 'var(--muted)', fontSize: 10, fontWeight: 500 }}
                />
                <Radar
                  name="Volume"
                  dataKey="A"
                  stroke="var(--accent)"
                  fill="var(--accent)"
                  fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-[var(--dim)] text-center leading-relaxed px-4">
            * This radar tracks your training bias. For a god-tier aesthetic, aim for equal intensity across Upper Chest, Lats, and Lateral Delts.
          </p>
        </div>

        {/* VOLUME CHART */}
        <div className="card">
          <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase mb-6">Volume History (Last 14 Sessions)</div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--muted)', fontSize: 10 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface2)', border: '1px solid var(--border)', fontSize: '12px', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="var(--accent)" 
                  fillOpacity={1} 
                  fill="url(#colorVol)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* EXERCISE LIST */}
      <div className="card">
        <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase mb-6">Recent Exercise Performance</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aestheticData.map((cat, i) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              key={cat.subject} 
              className="bg-[var(--surface2)] p-4 rounded-xl border border-[var(--border2)] flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-medium mb-1">{cat.subject}</div>
                <div className="text-[10px] text-[var(--muted)] uppercase">Total Category Volume</div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl text-[var(--accent)]">{Math.round(cat.A)}</div>
                <div className="text-[9px] text-[var(--dim)]">KG-REPS</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
