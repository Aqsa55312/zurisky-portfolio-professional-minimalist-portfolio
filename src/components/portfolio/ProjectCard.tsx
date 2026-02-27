import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  link: string;
  github?: string;
}
export function ProjectCard({ title, description, techStack, link, github }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        transition: { type: 'spring', stiffness: 400, damping: 17 }
      }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden bg-card border-border/50 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-colors duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between gap-4">
            <span className="text-xl font-bold tracking-tight truncate">{title}</span>
            <div className="flex items-center gap-3 shrink-0">
              {github && (
                <a 
                  href={github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-muted-foreground hover:text-foreground transition-colors p-1"
                  aria-label="View Source on GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              <a 
                href={link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-muted-foreground hover:text-primary transition-colors p-1"
                aria-label="View Live Project"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 pb-4">
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
            {description}
          </p>
        </CardContent>
        <CardFooter className="pt-0">
          <div className="flex flex-wrap gap-2 mt-auto">
            {techStack.map((tech) => (
              <Badge 
                key={tech} 
                variant="outline" 
                className="text-[10px] font-bold tracking-wider uppercase bg-secondary/30 border-emerald-500/10 hover:border-emerald-500/30 transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}