import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kgxymylyzfbfqqqtxmkk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtneHlteWx5emZiZnFxcXR4bWtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDA3NjYsImV4cCI6MjA5MjUxNjc2Nn0.ClS9daUZQbsaMvpwWnWF_xxwM0mogujXna-rM6WHBXw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const data = [
  { name: 'Machine lat pulldown', weight: 45.5, reps: 10, muscle: 'Back' },
  { name: 'Cable lat pulldown close grip', weight: 3, reps: 13, muscle: 'Back' },
  { name: 'T bar rows', weight: 30, reps: 7, muscle: 'Back' },
  { name: 'Tricep cable skullcrushers', weight: 0, reps: 9, muscle: 'Triceps' },
  { name: 'Tricep pushdown', weight: 8, reps: 10, muscle: 'Triceps' },
  { name: 'Incline Dumbbell Press', weight: 20, reps: 13, muscle: 'Upper Chest' },
  { name: 'Dips', weight: 0, reps: 9, muscle: 'Triceps' },
  { name: 'Pec dec fly', weight: 2, reps: 10, muscle: 'Chest' },
  { name: 'Incline dumbbell curls', weight: 10, reps: 9, muscle: 'Biceps' },
  { name: 'Dumbell shoulder press', weight: 20, reps: 7, muscle: 'Shoulders' },
  { name: 'Squat', weight: 60, reps: 11, muscle: 'Legs' },
  { name: 'Leg extension', weight: 10, reps: 8, muscle: 'Legs' },
  { name: 'Overhead tricep extensions', weight: 6, reps: 17, muscle: 'Triceps' },
  { name: 'Hammer cable curls', weight: 7, reps: 12, muscle: 'Biceps' },
  { name: 'Hammer curls', weight: 15, reps: 7, muscle: 'Biceps' },
  { name: 'Hammer curls', weight: 10, reps: 16, muscle: 'Biceps' },
  { name: 'Incline dumbbell curls', weight: 10, reps: 8, muscle: 'Biceps' },
  { name: 'Smith machine squats', weight: 50, reps: 13, muscle: 'Legs' },
  { name: 'Shoulder press barbell', weight: 15, reps: 8, muscle: 'Shoulders' }
];

async function run() {
  const date = new Date().toISOString().split('T')[0];
  console.log('Importing to date:', date);

  for (const item of data) {
    if (item.reps === 0) continue;
    
    let { data: ex } = await supabase.from('exercises').select('*').eq('name', item.name).maybeSingle();
    if (!ex) {
      const { data: nEx, error: nErr } = await supabase.from('exercises').insert({ name: item.name, muscle_group: item.muscle }).select().single();
      if (nErr) { console.error('Error creating exercise:', item.name, nErr); continue; }
      ex = nEx;
    }

    const { error: sErr } = await supabase.from('workout_sets').insert({
      exercise_id: ex.id,
      exercise_name: ex.name,
      weight: item.weight,
      reps: item.reps,
      logged_at: date
    });
    
    if (sErr) {
      console.error('Error inserting set:', item.name, sErr);
    } else {
      console.log('Successfully inserted:', item.name);
    }
  }
  console.log('Done.');
}

run();
