import React from 'react';
import { GraduationCap, Users } from 'lucide-react';
export function Education() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">Education</h2>
        </div>
        <div className="p-6 rounded-2xl bg-card border shadow-sm hover:border-emerald-500/30 transition-colors">
          <div className="space-y-1">
            <h3 className="font-bold text-lg">Universitas Logistik dan Bisnis Internasional (ULBI)</h3>
            <p className="text-primary font-medium">Diploma Teknik Informatika</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">GPA: 3.50 / 4.00</span>
            <span className="text-xs font-semibold px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded">Outstanding</span>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">Organizations</h2>
        </div>
        <div className="p-6 rounded-2xl bg-card border shadow-sm hover:border-emerald-500/30 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div className="space-y-1">
              <h3 className="font-bold text-lg">Majelis Permusyawaratan Mahasiswa (MPM KEMA)</h3>
              <p className="text-primary font-medium">Koordinator Komisi 2</p>
            </div>
            <span className="text-[10px] uppercase tracking-tighter font-bold text-muted-foreground bg-secondary px-2 py-1 rounded">
              Oct 2023 - Present
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Leading a team of 8 members responsible for legislative coordination and organizational oversight for the student government. Focusing on policy auditing and internal accountability.
          </p>
        </div>
      </div>
    </div>
  );
}