import React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';
export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
  ];
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent px-6',
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-border py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors">
          Zurisky<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
          <ThemeToggle className="relative" />
        </div>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle className="relative" />
        </div>
      </div>
    </nav>
  );
}