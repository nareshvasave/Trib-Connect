'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_JOBS } from '@/lib/mock-data';
import { Briefcase, MapPin } from 'lucide-react';

export default function JobsPage() {
  const [appliedJobs, setAppliedJobs] = useState<Record<string, boolean>>({});

  const handleApply = (id: string) => {
    setAppliedJobs(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500 mx-auto">
          <Briefcase className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          ST Job Listings & Enterprise Career Hub
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Explore government recruitments, Eklavya school teaching posts, and Van Dhan enterprise leadership roles.
        </p>
      </div>

      <div className="space-y-4">
        {MOCK_JOBS.map((job) => (
          <GlassCard key={job.id} className="p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/20 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {job.type.replace('_', ' ')}
                </span>
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 mt-1">{job.title}</h3>
                <p className="text-[11px] text-gray-400 font-medium">{job.company}</p>
              </div>

              <button
                onClick={() => handleApply(job.id)}
                className={`px-4 py-2 rounded-xl text-white font-bold text-xs shadow-md transition-all ${
                  appliedJobs[job.id] ? 'bg-emerald-500' : 'bg-amber-500 hover:bg-amber-600'
                }`}
              >
                {appliedJobs[job.id] ? 'Applied ✓' : 'Apply Now'}
              </button>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              {job.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {job.requirements.map((req, i) => (
                <span key={i} className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-[10px] font-medium text-gray-600 dark:text-gray-300">
                  • {req}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-gray-200/20">
              <span className="flex items-center">
                <MapPin className="w-3 h-3 mr-1 text-amber-500" /> {job.location}
              </span>
              <span className="font-bold text-emerald-500">{job.salary}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
