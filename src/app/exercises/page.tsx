// Implement animated empty state component using Framer Motion and lucide-react icons, matching the app's design system and aesthetic
import { motion } from 'framer-motion';
import { FiExercise } from 'lucide-react';

const EmptyState = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="card">
        <FiExercise size={48} color="var(--accent)" />
        <h2>No exercises logged yet</h2>
        <p>Get started by logging your first exercise!</p>
        <button>Navigate to Log Workout page</button>
      </div>
    </motion.div>
  );
};
