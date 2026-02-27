import React from 'react';
import { ProjectCard } from './ProjectCard';
const PROJECTS = [
  {
    title: 'Pos Logistics Dashboard',
    description: 'Internal tracking and analytics system for PT POS PERSERO to monitor delivery KPIs and warehouse logistics.',
    techStack: ['Flask', 'MySQL', 'Chart.js', 'Bootstrap'],
    link: 'https://github.com/zurisky/pos-logistics-dashboard',
    github: 'https://github.com/zurisky/pos-logistics-dashboard'
  },
  {
    title: 'E-Commerce Engine',
    description: 'Scalable e-commerce solution with high search visibility, dynamic inventory management, and integrated payments.',
    techStack: ['Laravel', 'PostgreSQL', 'Tailwind CSS', 'Alpine.js'],
    link: 'https://github.com/zurisky/ecommerce-engine',
    github: 'https://github.com/zurisky/ecommerce-engine'
  },
  {
    title: 'Inventory Guard',
    description: 'Warehouse management system designed for SMEs with automated stock alerts and real-time reporting.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    link: 'https://github.com/zurisky/inventory-guard',
    github: 'https://github.com/zurisky/inventory-guard'
  },
  {
    title: 'Mobile Attendance App',
    description: 'Cross-platform mobile application for employee attendance tracking using GPS and biometric authentication.',
    techStack: ['Flutter', 'Firebase', 'Dart'],
    link: 'https://github.com/zurisky/flutter-attendance-app',
    github: 'https://github.com/zurisky/flutter-attendance-app'
  },
  {
    title: 'Portfolio V2',
    description: 'Modern, high-performance personal portfolio built with Next.js featuring smooth scroll and dark mode.',
    techStack: ['Next.js', 'React', 'Framer Motion', 'Tailwind'],
    link: 'https://github.com/zurisky/portfolio-v2',
    github: 'https://github.com/zurisky/portfolio-v2'
  },
  {
    title: 'Scalable API Gateway',
    description: 'Centralized entry point for microservices handling authentication, rate limiting, and request routing.',
    techStack: ['Node.js', 'Express', 'Redis', 'Docker'],
    link: 'https://github.com/zurisky/api-gateway',
    github: 'https://github.com/zurisky/api-gateway'
  }
];
export function Projects() {
  return (
    <div className="space-y-12">
      <div className="space-y-2 text-center md:text-left">
        <h2 className="text-3xl font-bold tracking-tight">Selected Projects</h2>
        <p className="text-muted-foreground">Showcasing my work across frontend, backend, and mobile platforms.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}