import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
export function Hero() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium border border-emerald-200 dark:border-emerald-800">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for new projects
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
          Hi, I'm <span className="text-primary">Zurisky Aqsa Firmansyah</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
          Web Developer & Informatics Student focused on building clean, high-performance digital experiences.
        </p>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm font-medium">Bandung, Indonesia</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground group" asChild>
            <a href="#projects">
              View Work
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full hover:bg-secondary transition-colors">
            <a href="mailto:hello@zurisky.com">Get in touch</a>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}