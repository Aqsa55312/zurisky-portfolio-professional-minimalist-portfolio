import React from 'react';
import { ProjectCard } from './ProjectCard';
const PROJECTS = [
  {
    title: 'Pos Logistics Dashboard',
    description: 'A comprehensive tracking system built during internship to visualize delivery efficiency and inventory management using real-time data.',
    techStack: ['Flask', 'MySQL', 'Chart.js', 'Bootstrap'],
    link: '#',
    github: '#'
  },
  {
    title: 'E-Commerce Engine',
    description: 'Custom-built e-commerce solution with advanced search visibility features, SEO optimization, and a seamless checkout experience.',
    techStack: ['Laravel', 'PostgreSQL', 'Tailwind CSS', 'Alpine.js'],
    link: '#',
    github: '#'
  },
  {
    title: 'Inventory Guard',
    description: 'Web-based inventory control system for small and medium enterprises, featuring automated stock alerts and supplier tracking.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    link: '#',
    github: '#'
  }
];
export function Projects() {
  return (
    <div className="space-y-12">
      <div className="space-y-2 text-center md:text-left">
        <h2 className="text-3xl font-bold tracking-tight">Selected Projects</h2>
        <p className="text-muted-foreground">A few highlight pieces from my development journey.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={idx} {...project} />
        ))}
      </div>
    </div>
  );
}