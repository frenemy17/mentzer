import { useState, useEffect, useCallback } from 'react';
import { supabase, Exercise, WorkoutSet } from '@/lib/supabase';

export function useWorkout(date: string) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchExercises = useCallback(async () => {
    const { data } = await supabase.from('exercises').select('*').order('name');
    if (data) setExercises(data);
  }, []);

  const fetchSets = useCallback(async () => {
    if (!date) return;
    setLoading(true);
    // Join with exercises to get muscle_group
    const { data, error } = await supabase
      .from('workout_sets')
      .select(`
        *,
        exercises:exercise_id (muscle_group)
      `)
      .eq('logged_at', date)
      .order('created_at');
    
    if (error) {
      console.error('Error fetching sets:', error);
    }

    if (data) {
      const mapped = (data as unknown as (WorkoutSet & { exercises: { muscle_group: string | null } })[]).map((s) => ({
        ...s,
        muscle_group: s.exercises?.muscle_group || null
      }));
      setSets(mapped);
    }
    setLoading(false);
  }, [date]);

  const addSet = async (exName: string, weight: number, reps: number) => {
    let ex = exercises.find(e => e.name.toLowerCase() === exName.toLowerCase());
    
    if (!ex) {
      const { data: newEx } = await supabase
        .from('exercises')
        .insert({ name: exName, muscle_group: null })
        .select()
        .single();
      if (newEx) {
        ex = newEx;
        setExercises(prev => [...prev, newEx].sort((a,b) => a.name.localeCompare(b.name)));
      }
    }

    if (!ex) return;

    // Database calculates volume automatically
    const { data: newSet, error } = await supabase
      .from('workout_sets')
      .insert({
        exercise_id: ex.id,
        exercise_name: ex.name,
        weight,
        reps,
        logged_at: date
      })
      .select(`
        *,
        exercises:exercise_id (muscle_group)
      `)
      .single();

    if (error) {
      console.error('Error adding set:', error);
    }

    if (newSet) {
      const mapped = {
        ...(newSet as unknown as WorkoutSet),
        muscle_group: (newSet as unknown as { exercises: { muscle_group: string | null } }).exercises?.muscle_group || null
      };
      setSets(prev => [...prev, mapped]);
    }
  };

  const deleteSet = async (id: string) => {
    await supabase.from('workout_sets').delete().eq('id', id);
    setSets(prev => prev.filter(s => s.id !== id));
  };

  const clearSession = async () => {
    if (!confirm('Clear all sets for this date?')) return;
    await supabase.from('workout_sets').delete().eq('logged_at', date);
    setSets([]);
  };

  useEffect(() => {
    fetchExercises();
  }, [fetchExercises]);

  useEffect(() => {
    fetchSets();
  }, [fetchSets]);

  return { exercises, sets, loading, addSet, deleteSet, clearSession, refreshSets: fetchSets };
}
