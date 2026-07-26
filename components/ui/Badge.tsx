'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function VerifiedBadge({ className = 'w-4 h-4 text-emerald-500' }: { className?: string }) {
  return (
    <span title="Verified Tribal Member" className="inline-flex items-center">
      <CheckCircle2 className={className} />
    </span>
  );
}

export function TribeBadge({ name }: { name: string }) {
  return (
    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      {name} Tribe
    </span>
  );
}

export function StatusBadge({ text, type = 'emerald' }: { text: string; type?: 'emerald' | 'amber' | 'indigo' | 'rose' }) {
  const colorMap = {
    emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
    indigo: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    rose: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${colorMap[type]}`}>
      {text}
    </span>
  );
}
