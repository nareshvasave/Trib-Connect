'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_SCHEMES } from '@/lib/mock-data';
import { Landmark, Search, ExternalLink, Calendar, CheckCircle2, Calculator } from 'lucide-react';

export default function GovernmentSchemesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [showCalculator, setShowCalculator] = useState(false);
  const [eligibleResult, setEligibleResult] = useState<string | null>(null);

  const categories = ['ALL', 'HOUSING & INFRASTRUCTURE', 'SCHOLARSHIP', 'AGRICULTURE & FOREST PRODUCE'];

  const filteredSchemes = MOCK_SCHEMES.filter((sch) => {
    const matchesSearch = sch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          sch.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || sch.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-500 mx-auto">
          <Landmark className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-indigo-500 bg-clip-text text-transparent">
          Government Tribal Schemes & Scholarships
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Discover welfare initiatives from the Ministry of Tribal Affairs, State Welfare Boards, and TRIFED tailored for ST citizens.
        </p>

        <button
          onClick={() => setShowCalculator(true)}
          className="mt-3 inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
        >
          <Calculator className="w-4 h-4" />
          <span>Check Scheme Eligibility</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search schemes by title or ministry..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full text-xs bg-gray-100/80 dark:bg-gray-800/80 border border-transparent focus:border-indigo-500 focus:outline-none text-gray-800 dark:text-gray-100"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-full text-[11px] font-bold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'liquid-glass text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme Cards */}
      <div className="space-y-4">
        {filteredSchemes.map((sch) => (
          <GlassCard key={sch.id} className="p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/20 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  {sch.category}
                </span>
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 mt-1">{sch.title}</h3>
                <p className="text-[11px] text-gray-400 font-medium">{sch.department}</p>
              </div>

              <a
                href={sch.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
              >
                <span>Apply Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <span className="font-bold text-emerald-700 dark:text-emerald-300 block mb-0.5">Key Benefit</span>
                <p className="text-gray-700 dark:text-gray-300">{sch.benefit}</p>
              </div>

              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <span className="font-bold text-amber-700 dark:text-amber-300 block mb-0.5">Eligibility</span>
                <p className="text-gray-700 dark:text-gray-300">{sch.eligibility}</p>
              </div>
            </div>

            <div className="flex items-center text-[10px] text-gray-400 space-x-1 pt-1">
              <Calendar className="w-3 h-3 text-indigo-400" />
              <span>Deadline: {sch.deadline}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Eligibility Calculator Modal */}
      {showCalculator && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <GlassCard className="w-full max-w-md p-6 space-y-4 border border-indigo-500/30">
            <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
              <Calculator className="w-4 h-4 text-indigo-500" />
              <span>ST Eligibility Calculator</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Target Category</label>
                <select className="w-full p-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <option>ST Student Scholarship</option>
                  <option>Van Dhan Tribal SHG Loan</option>
                  <option>PM-JANMAN Housing</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Annual Family Income</label>
                <input
                  type="text"
                  placeholder="e.g. ₹2.5 Lakhs"
                  className="w-full p-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                />
              </div>

              <button
                onClick={() => setEligibleResult('Eligible for 100% Post-Matric & National Overseas Scholarship')}
                className="w-full py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-md"
              >
                Calculate Eligibility
              </button>

              {eligibleResult && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{eligibleResult}</span>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowCalculator(false)}
              className="w-full py-1 text-xs text-gray-400 hover:text-gray-600"
            >
              Close
            </button>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
