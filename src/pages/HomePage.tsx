import React from 'react';
import { Navbar } from '@/components/portfolio/Navbar';
import { Hero } from '@/components/portfolio/Hero';
import { Experience } from '@/components/portfolio/Experience';
import { Skills } from '@/components/portfolio/Skills';
import { Projects } from '@/components/portfolio/Projects';
import { Education } from '@/components/portfolio/Education';
import { Footer } from '@/components/portfolio/Footer';
export function HomePage() {
  return (
    <div className="min-h-screen bg-background selection:bg-emerald-100 selection:text-emerald-900 dark:selection:bg-emerald-900/30">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 space-y-24 py-12">
        <section id="home">
          <Hero />
        </section>
        <section id="experience" className="scroll-mt-24">
          <Experience />
        </section>
        <section id="skills" className="scroll-mt-24">
          <Skills />
        </section>
        <section id="projects" className="scroll-mt-24">
          <Projects />
        </section>
        <section id="education" className="scroll-mt-24">
          <Education />
        </section>
      </main>
      <Footer />
    </div>
  );
}