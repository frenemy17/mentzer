import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Exercise = {
  id: string;
  name: string;
  muscle_group: string | null;
  created_at: string;
};

export type WorkoutSet = {
  id: string;
  exercise_id: string;
  weight: number;
  reps: number;
  logged_at: string;
  created_at: string;
  // Note: exercise_name, muscle_group, volume, and set_number might not be in the DB
  // We will handle them manually or by joining
  exercise_name?: string; 
  muscle_group?: string | null;
  volume?: number;
  set_number?: number;
};
