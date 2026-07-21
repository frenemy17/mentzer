import { motion } from 'framer-motion';
import { Trash2, Plus, Calendar } from 'lucide-react';

const EmptyState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='bg-white p-8 rounded-lg shadow-md'
    >
      <h2 className='text-2xl font-bold mb-4'>No exercises logged yet!</h2>
      <p className='text-lg mb-4'>Get started by logging your first exercise!</p>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Log Workout</button>
    </motion.div>
  );
};

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  if (exercises.length === 0) {
    return <EmptyState />;
  }

  // rest of the code
import { Trash2, Plus, Calendar } from 'lucide-react';

const EmptyState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='bg-white p-8 rounded-lg shadow-md'
    >
      <h2 className='text-2xl font-bold mb-4'>No exercises logged yet!</h2>
      <p className='text-lg mb-4'>Get started by logging your first exercise!</p>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Log Workout</button>
    </motion.div>
  );
};

import { useState, useEffect, useMemo } from 'react';
import { supabase, Exercise, WorkoutSet } from '@/lib/supabase';
import { Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

type ExerciseStats = Exercise & {
  maxW: number;
  maxR: number;
  e1rm: number;
  trend: 'up' | 'down' | 'neutral';
  recentVols: number[];
};

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data: exData } = await supabase.from('exercises').select('*').order('name');
      const { data: setData } = await supabase.from('workout_sets').select('*').order('logged_at');
      if (exData) setExercises(exData);
      if (setData) setSets(setData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const exStats = useMemo(() => {
    const stats: ExerciseStats[] = [];
    exercises.forEach(ex => {
      const exSets = sets.filter(s => s.exercise_name === ex.name);
      if (exSets.length === 0) return;

      const maxW = Math.max(...exSets.map(s => s.weight));
      const maxR = Math.max(...exSets.filter(s => s.weight === maxW).map(s => s.reps));
      const e1rm = Math.round(maxW * (1 + maxR/30));
      const recentVols = exSets.slice(-5).map(s => s.volume || 0);
      
      const lastVol = recentVols[recentVols.length - 1] || 0;
      const prevVol = recentVols[recentVols.length - 2] || 0;
      const trend = lastVol > prevVol ? 'up' : lastVol < prevVol ? 'down' : 'neutral';

      stats.push({ ...ex, maxW, maxR, e1rm, trend, recentVols });
    });
    return stats;
  }, [exercises, sets]);

  const filteredStats = exStats.filter(s => 
    (s.name.toLowerCase().includes(search.toLowerCase()) || (s.muscle_group || '').toLowerCase().includes(search.toLowerCase())) &&
    (!filter || s.muscle_group === filter)
  );

  const muscles = Array.from(new Set(exercises.map(e => e.muscle_group).filter(Boolean)));

  if (loading) return <div className="p-8 text-[var(--muted)]">Loading metrics...</div>;

  return (
    <div className="animate-fadein">
      <header className="mb-8">
        <h1 className="font-display text-5xl md:text-6xl tracking-wider leading-none">EXERCISES</h1>
        <p className="text-[11px] text-[var(--muted)] tracking-widest mt-1 uppercase">Personal Records & Strength History</p>
      </header>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--dim)]" />
          <input 
            type="text" 
            placeholder="Search exercises or muscles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-10"
          />
        </div>
        <div className="relative w-full md:w-[200px]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--dim)]" />
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-base pl-10 appearance-none inline-block align-middle cursor-pointer"
          >
            <option value="">All Muscles</option>
            {muscles.map(m => <option key={m} value={m!}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="px-6 py-4 text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium">Exercise</th>
              <th className="px-6 py-4 text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium">Best weight</th>
              <th className="px-6 py-4 text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium text-center">Best Reps</th>
              <th className="px-6 py-4 text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium text-center">Est. 1RM</th>
              <th className="px-6 py-4 text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filteredStats.map((s, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                key={s.id} 
                className="hover:bg-[var(--surface2)]/50 transition-colors"
              >
                <td className="px-6 py-5">
                  <div className="font-medium text-sm">{s.name}</div>
                  <div className="text-[9px] text-[var(--muted)] uppercase mt-0.5 tracking-tighter">{s.muscle_group || 'general'}</div>
                </td>
                <td className="px-6 py-5">
                  <span className="font-display text-2xl text-[var(--accent)]">{s.maxW}kg</span>
                </td>
                <td className="px-6 py-5 text-center text-[var(--muted)] text-sm">
                  {s.maxR}
                </td>
                <td className="px-6 py-5 text-center text-[var(--muted)] text-sm">
                  {s.e1rm}kg
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-0.5 h-6 items-end">
                    {s.recentVols.map((v: number, j: number) => {
                      const max = Math.max(...s.recentVols, 1);
                      const h = Math.round((v / max) * 20);
                      return (
                        <div 
                          key={j} 
                          className="w-1 rounded-t-sm"
                          style={{ 
                            height: `${Math.max(2, h)}px`,
                            backgroundColor: j === s.recentVols.length - 1 ? 'var(--accent)' : 'var(--dim)'
                          }}
                        />
                      );
                    })}
                    {s.recentVols.length === 0 && <span className="text-[var(--dim)]">—</span>}
                  </div>
                </td>
              </motion.tr>
            ))}
            {filteredStats.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[var(--dim)] text-xs uppercase tracking-widest">No matching exercises found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
