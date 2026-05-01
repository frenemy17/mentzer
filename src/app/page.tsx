'use client';

import { useState, useMemo } from 'react';
import { useWorkout } from '@/hooks/useWorkout';
import { Trash2, Plus, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LogPage() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const { exercises, sets, addSet, deleteSet, clearSession } = useWorkout(date);

  const [exInput, setExInput] = useState('');
  const [weightInput, setWeightInput] = useState('');
  const [repsInput, setRepsInput] = useState('');
  const [showDrop, setShowDrop] = useState(false);

  const filteredEx = useMemo(() => {
    if (!exInput) return [];
    return exercises.filter(e => e.name.toLowerCase().includes(exInput.toLowerCase())).slice(0, 8);
  }, [exercises, exInput]);

  const stats = useMemo(() => {
    const vol = sets.reduce((s, r) => s + (r.volume || 0), 0);
    const exCount = new Set(sets.map(s => s.exercise_name)).size;
    const orms = sets.filter(s => s.weight && s.reps).map(s => Math.round(s.weight * (1 + s.reps/30)));
    const avgOrm = orms.length ? Math.round(orms.reduce((a,b) => a+b, 0) / orms.length) : 0;
    return { sets: sets.length, vol, exCount, avgOrm };
  }, [sets]);

  const handleAdd = async () => {
    if (!exInput || !repsInput) return;
    await addSet(exInput, parseFloat(weightInput) || 0, parseInt(repsInput));
    setWeightInput('');
    setRepsInput('');
    setShowDrop(false);
  };

  const groupedSets = sets.reduce((acc, set) => {
    const name = set.exercise_name || 'Unknown Exercise';
    if (!acc[name]) acc[name] = [];
    acc[name].push(set);
    return acc;
  }, {} as Record<string, typeof sets>);

  return (
    <div className="animate-fadein">
      <header className="mb-8">
        <h1 className="font-display text-5xl md:text-6xl tracking-wider leading-none">LOG WORKOUT</h1>
        <p className="text-[11px] text-[var(--muted)] tracking-widest mt-1 uppercase">
          {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </header>

      {/* METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'sets', val: stats.sets, accent: true },
          { label: 'volume (kg)', val: Math.round(stats.vol) },
          { label: 'exercises', val: stats.exCount },
          { label: 'est. 1rm avg', val: stats.avgOrm ? stats.avgOrm + 'kg' : '—' }
        ].map((m, i) => (
          <div key={i} className="metric">
            <div className="metric-label">{m.label}</div>
            <div className={`metric-val ${m.accent ? 'metric-val-accent' : ''}`}>{m.val}</div>
          </div>
        ))}
      </div>

      {/* ADD SET CARD */}
      <div className="card relative z-20">
        <div className="flex items-center justify-between mb-5">
          <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase">Add New Set</div>
          <div className="flex items-center gap-2 bg-[var(--surface2)] px-3 py-1.5 rounded-lg border border-[var(--border2)]">
            <Calendar className="w-3.5 h-3.5 text-[var(--muted)]" />
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent border-none text-[11px] font-mono text-[var(--text)] outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 relative">
            <div className="field">
              <label>Exercise</label>
              <div className="relative">
                <input 
                  type="text" 
                  autoComplete="off"
                  placeholder="Seach or add new..."
                  value={exInput}
                  onChange={(e) => { setExInput(e.target.value); setShowDrop(true); }}
                  onFocus={() => setShowDrop(true)}
                  className="input-base"
                />
                <AnimatePresence>
                  {showDrop && (exInput || filteredEx.length > 0) && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-[var(--surface2)] border border-[var(--border2)] rounded-xl shadow-2xl z-50 max-height-[250px] overflow-y-auto"
                    >
                      {filteredEx.map(ex => (
                        <div 
                          key={ex.id} 
                          onClick={() => { setExInput(ex.name); setShowDrop(false); }}
                          className="px-4 py-3 hover:bg-[var(--border)] cursor-pointer flex justify-between items-center transition-colors border-b border-[var(--border)] last:border-0"
                        >
                          <span className="text-xs">{ex.name}</span>
                          <span className="text-[9px] text-[var(--muted)] uppercase tracking-tighter bg-[var(--surface)] px-2 py-0.5 rounded-full">{ex.muscle_group || 'other'}</span>
                        </div>
                      ))}
                      {!exercises.some(e => e.name.toLowerCase() === exInput.toLowerCase()) && exInput.length > 2 && (
                        <div 
                          onClick={() => setShowDrop(false)}
                          className="px-4 py-3 hover:bg-[var(--border)] cursor-pointer text-[var(--accent)] text-xs flex items-center gap-2"
                        >
                          <Plus className="w-3 h-3" /> Add &quot;{exInput}&quot;
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="field">
              <label>Weight (kg)</label>
              <input 
                type="number" 
                placeholder="0.0"
                step="0.5"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="input-base text-center"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="field">
              <label>Reps</label>
              <input 
                type="number" 
                placeholder="0"
                value={repsInput}
                onChange={(e) => setRepsInput(e.target.value)}
                className="input-base text-center"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <button 
              onClick={handleAdd}
              className="btn btn-primary w-full h-[42px] flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
        </div>
      </div>

      {/* SESSION SETS */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase">Session Summary</div>
          <button onClick={clearSession} className="text-[10px] text-[var(--dim)] hover:text-[var(--danger)] transition-colors uppercase tracking-widest">Clear All</button>
        </div>

        <div className="space-y-8">
          {Object.entries(groupedSets).map(([name, rowSets]) => (
            <div key={name} className="group">
              <div className="flex items-center gap-3 border-b border-[var(--border)] pb-2 mb-3">
                <h3 className="text-sm font-medium">{name}</h3>
                <span className="text-[9px] text-[var(--accent)] bg-[rgba(232,255,71,0.08)] px-2 py-0.5 rounded-full border border-[rgba(232,255,71,0.2)]">
                  {rowSets[0].muscle_group || 'general'}
                </span>
              </div>
              <div className="space-y-1">
                {rowSets.map((s, idx) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={s.id} 
                    className="grid grid-cols-[30px_1fr_80px_80px_80px_30px] items-center gap-2 py-2 text-xs border-b border-[var(--border)]/50 last:border-0 hover:bg-[var(--surface2)]/50 transition-colors px-2 -mx-2 rounded"
                  >
                    <span className="text-[var(--dim)] font-mono text-[10px]">{idx + 1}</span>
                    <span className="text-[var(--muted)] truncate">{name}</span>
                    <span className="font-medium text-[var(--text)] text-right">{s.weight}kg</span>
                    <span className="text-[var(--text)] text-right">{s.reps} reps</span>
                    <span className="text-[var(--muted)] text-right">{s.volume} v</span>
                    <button onClick={() => deleteSet(s.id)} className="text-[var(--dim)] hover:text-[var(--danger)] transition-colors justify-self-end">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {sets.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--dim)] opacity-30">
              <Plus className="w-10 h-10 mb-2 stroke-[1]" />
              <div className="text-xs uppercase tracking-widest">No sets logged today</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
