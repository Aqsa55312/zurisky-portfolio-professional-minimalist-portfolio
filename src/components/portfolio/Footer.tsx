import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1">
          <p className="text-sm font-semibold text-foreground">© 2025 Zurisky Aqsa Firmansyah</p>
          <p className="text-xs text-muted-foreground">Handcrafted with React & Tailwind CSS.</p>
        </div>
        <div className="flex items-center gap-8">
          <a 
            href="https://github.com/zurisky" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a 
            href="https://linkedin.com/in/zurisky-aqsa-firmansyah" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a 
            href="mailto:zurizky.ayudish7@gmail.com" 
            className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110"
          >
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}