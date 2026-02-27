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
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card className="h-full flex flex-col overflow-hidden bg-card border-border/50 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5 transition-all">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="text-xl font-bold tracking-tight">{title}</span>
            <div className="flex gap-2">
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <Github className="h-5 w-5" />
                </a>
              )}
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {description}
          </p>
        </CardContent>
        <CardFooter>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="text-[10px] font-bold tracking-wider uppercase bg-secondary/50">
                {tech}
              </Badge>
            ))}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}