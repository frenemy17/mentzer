import { useState, useEffect } from 'react';
import { supabase, WorkoutSet } from '@/lib/supabase';

export function useProgress() {
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const { data } = await supabase
      .from('workout_sets')
      .select(`
        *,
        exercises:exercise_id (muscle_group)
      `)
      .order('logged_at', { ascending: true });
    
    if (data) {
      const mapped = (data as unknown as (WorkoutSet & { exercises: { muscle_group: string | null } })[]).map((s) => ({
        ...s,
        muscle_group: s.exercises?.muscle_group || null
      }));
      setSets(mapped);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getAestheticData = () => {
    const categories = {
      'Upper Chest': ['incline', 'upper chest'],
      'Lats': ['pull up', 'lat pulldown', 'row', 'lat'],
      'Lateral Delts': ['lateral raise', 'side delt'],
      'Rear Delts': ['rear delt', 'face pull'],
      'Arms': ['bicep', 'tricep', 'curl', 'extension'],
      'Abs': ['abs', 'crunch', 'leg raise', 'plank']
    };

    const volByCategory: Record<string, number> = {
      'Upper Chest': 0,
      'Lats': 0,
      'Lateral Delts': 0,
      'Rear Delts': 0,
      'Arms': 0,
      'Abs': 0
    };

    sets.forEach(s => {
      const name = s.exercise_name?.toLowerCase() || '';
      const vol = s.volume || 0;
      for (const [cat, keywords] of Object.entries(categories)) {
        if (keywords.some(k => name.includes(k))) {
          volByCategory[cat] += vol;
          break;
        }
      }
    });

    return Object.entries(volByCategory).map(([subject, fullMark]) => ({
      subject,
      A: fullMark,
      fullMark: Math.max(...Object.values(volByCategory), 1)
    }));
  };

  return { sets, loading, getAestheticData };
}
