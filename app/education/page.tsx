'use client';

import React from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { BookOpen, Download, FileText, GraduationCap, Sparkles } from 'lucide-react';

const RESOURCES = [
  { id: 'res_1', title: 'EMRS Class 10 Science & Math Model Question Paper 2026', category: 'Eklavya CBSE Model Paper', size: '2.4 MB PDF', downloads: 1420 },
  { id: 'res_2', title: 'Ol Chiki Primary Script Learning Handbook & Alphabet Chart', category: 'Language Workbook', size: '5.1 MB PDF', downloads: 3890 },
  { id: 'res_3', title: 'National Overseas ST Scholarship Application Guide & SOP Template', category: 'Scholarship Guide', size: '1.2 MB PDF', downloads: 980 },
];

export default function EducationPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-indigo-500/20">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-500 mx-auto">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-indigo-500 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
          Tribal Student Education & Career Portal
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Free study notes, Eklavya Model Residential School materials, and ST fellowship guidance.
        </p>
      </div>

      <div className="space-y-3">
        {RESOURCES.map((res) => (
          <GlassCard key={res.id} className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-500">{res.category}</span>
                <h3 className="font-bold text-xs text-gray-800 dark:text-gray-100">{res.title}</h3>
                <span className="text-[10px] text-gray-400">{res.size} • {res.downloads} Downloads</span>
              </div>
            </div>

            <button className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-1">
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
