import React from 'react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    skills: ['Next.js', 'React', 'Vue.js', 'Tailwind CSS', 'TypeScript', 'Flutter']
  },
  {
    title: 'Backend',
    skills: ['Laravel', 'PHP', 'Python', 'Flask', 'Node.js']
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'Supabase']
  },
  {
    title: 'Tools',
    skills: ['Git', 'Docker', 'Postman', 'Vercel']
  }
];
export function Skills() {
  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Technical Expertise</h2>
        <p className="text-muted-foreground">Specialized tools and technologies I use to build robust applications.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((category, catIdx) => (
          <div key={category.title} className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (catIdx * 0.1) + (idx * 0.05) }}
                >
                  <Badge
                    variant="secondary"
                    className="px-3 py-1 text-xs font-medium border border-transparent hover:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}