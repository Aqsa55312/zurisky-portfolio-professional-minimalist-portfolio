import React from 'react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
const SKILLS = [
  'Next.js', 'React', 'Vue.js', 'Laravel', 'PHP', 'Python', 'Flask', 
  'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Flutter', 'TypeScript'
];
export function Skills() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Technical Expertise</h2>
        <p className="text-muted-foreground">My current stack and specialized tools.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {SKILLS.map((skill, idx) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium border border-transparent hover:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all cursor-default"
            >
              {skill}
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  );
}