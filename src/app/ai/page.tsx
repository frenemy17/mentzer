'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Sparkles, Target, Zap, TrendingUp, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AITarget {
  exercise: string;
  target: string;
  reason: string;
}

interface AIRecommendation {
  analysis: string;
  predictions: string;
  targets: AITarget[];
  aesthetic_tip: string;
  motivation: string;
}

export default function AICoachPage() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getAIAdvice = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch last 30 days of workout data
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const { data: history } = await supabase
        .from('workout_sets')
        .select('exercise_name, muscle_group, weight, reps, volume, logged_at')
        .gte('logged_at', thirtyDaysAgo.toISOString().split('T')[0]);

      // 2. Call our API
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          history, 
          goal: "Build a classic V-taper with wide shoulders, thick upper chest, and tiny waist." 
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setRecommendation(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate advice. Ensure your Groq API Key is set.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fadein">
      <header className="mb-8">
        <h1 className="font-display text-5xl md:text-6xl tracking-wider leading-none">AI COACH</h1>
        <p className="text-[11px] text-[var(--muted)] tracking-widest mt-1 uppercase">Advanced Aesthetics Hypertrophy Engine</p>
      </header>

      <div className="card border-[rgba(232,255,71,0.15)] bg-[rgba(232,255,71,0.02)]">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="bg-[var(--accent)] p-4 rounded-full">
            <Sparkles className="w-8 h-8 text-[#0a0a0a]" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-sm font-medium mb-1 uppercase tracking-wider">Aesthetic Hypertrophy Predictor</h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Our AI analyzes your volume-to-intensity ratios for Lateral Delts, Upper Chest, and Lats. 
              It predicts your next 8 weeks of growth based on your current progressive overload trend.
            </p>
          </div>
          <button 
            onClick={getAIAdvice}
            disabled={loading}
            className="btn btn-primary min-w-[200px] h-[50px] flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <>Generate Strategy</>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 rounded-xl border border-[var(--danger)] bg-[rgba(255,71,71,0.05)] text-[var(--danger)] text-xs flex items-center gap-3"
          >
            <div className="w-4 h-4 shrink-0"><Info className="w-full h-full" /></div>
            {error}
          </motion.div>
        )}

        {recommendation && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 mt-8"
          >
             {/* ANALYSIS & PREDICTION */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 card bg-[var(--surface2)]">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-[var(--accent)]" />
                    <span className="text-[10px] text-[var(--muted)] uppercase tracking-widest">Aesthetic Balance Analysis</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text)]">{recommendation.analysis}</p>
                </div>
                <div className="card border-[var(--success)]/20 bg-[var(--success)]/5">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-[var(--success)]" />
                    <span className="text-[10px] text-[var(--success)] uppercase tracking-widest">Hypertrophy Forecast</span>
                  </div>
                  <p className="text-sm font-medium text-[var(--text)]">{recommendation.predictions}</p>
                </div>
             </div>

             {/* TARGETS */}
             <div className="card">
                <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase mb-6">Immediate Targets (Next Session)</div>
                <div className="space-y-4">
                  {recommendation.targets.map((t, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[var(--surface2)] rounded-xl border border-[var(--border2)] gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] text-xs font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <div className="text-sm font-medium">{t.exercise}</div>
                          <div className="text-[10px] text-[var(--muted)] italic mt-0.5">{t.reason}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-[var(--dim)] uppercase tracking-wider">Target:</span>
                        <div className="bg-[var(--accent)] text-[#0a0a0a] px-4 py-1.5 rounded-lg font-mono text-sm font-bold">
                          {t.target}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             {/* MOTIVATION & TIP */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card relative overflow-hidden group">
                  <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-[var(--accent)] opacity-5 rotate-12 group-hover:scale-110 transition-transform" />
                  <div className="text-[10px] text-[var(--muted)] tracking-widest uppercase mb-3">Elite Technique Hack</div>
                  <p className="text-sm italic leading-relaxed text-[var(--text)] relative z-10">&quot;{recommendation.aesthetic_tip}&quot;</p>
                </div>
                <div className="card flex flex-col justify-center items-center text-center">
                   <div className="text-[10px] text-[var(--accent)] uppercase tracking-widest mb-2">Coach&apos;s Note</div>
                   <p className="text-xl font-display tracking-wide uppercase leading-tight italic">&quot;{recommendation.motivation}&quot;</p>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
