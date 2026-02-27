import React from 'react';
import { motion } from 'framer-motion';
const EXPERIENCES = [
  {
    role: 'Full-Stack Web Developer (Internship)',
    company: 'PT POS PERSERO',
    period: 'Aug 2025 - Nov 2025',
    metrics: [
      { label: 'Workflow Efficiency', value: '40%' },
      { label: 'Logistics Focus', value: 'Tracking' }
    ],
    description: 'Developed internal systems to optimize logistics tracking and warehouse management. Improved data processing speed and inventory accuracy for nation-wide operations.'
  },
  {
    role: 'Lead Web Developer',
    company: 'PixelDege',
    period: 'Feb 2025 - Present',
    metrics: [
      { label: 'Search Visibility', value: '60%' },
      { label: 'Completed Projects', value: '12+' }
    ],
    description: 'Serving as the lead developer for diverse client projects ranging from conversion-focused landing pages to complex e-commerce platforms. Focused on high SEO performance and accessibility.'
  }
];
export function Experience() {
  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold tracking-tight">Work History</h2>
      <div className="space-y-16">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative pl-8 border-l border-emerald-500/20"
          >
            <div className="absolute left-[-5.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                <p className="text-emerald-600 dark:text-emerald-400 font-semibold">{exp.company}</p>
              </div>
              <span className="text-sm font-medium px-3 py-1 rounded-full bg-secondary text-muted-foreground border">
                {exp.period}
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-2xl leading-relaxed">
              {exp.description}
            </p>
            <div className="flex flex-wrap gap-8">
              {exp.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">{metric.label}</p>
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{metric.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}