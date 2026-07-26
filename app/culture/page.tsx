'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_LANGUAGE_LESSONS } from '@/lib/mock-data';
import { BookOpen, Volume2, Sparkles, Music, Calendar } from 'lucide-react';

export default function CulturePage() {
  const [selectedLanguage, setSelectedLanguage] = useState('Santali');

  const filteredLessons = MOCK_LANGUAGE_LESSONS.filter((l) => l.language === selectedLanguage);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Tribal Culture, Language Arcade & Folk Archives
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Learn indigenous scripts like Ol Chiki & Mundari Bani, listen to traditional folk ballads, and celebrate ancestral wisdom.
        </p>
      </div>

      {/* Language Selector */}
      <div className="flex justify-center space-x-2">
        {['Santali', 'Gondi', 'Mundari'].map((lng) => (
          <button
            key={lng}
            onClick={() => setSelectedLanguage(lng)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedLanguage === lng
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md'
                : 'liquid-glass text-gray-700 dark:text-gray-300'
            }`}
          >
            {lng} Language
          </button>
        ))}
      </div>

      {/* Phrase Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredLessons.map((lesson) => (
          <GlassCard key={lesson.id} className="p-4 space-y-3 border border-emerald-500/20">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  {lesson.category} {lesson.script ? `• ${lesson.script}` : ''}
                </span>
                <h3 className="font-extrabold text-base text-gray-800 dark:text-gray-100 mt-1">
                  "{lesson.phrase}"
                </h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  Translation: {lesson.translation}
                </p>
              </div>
              <button className="p-2.5 rounded-full bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Folk Music & Audio Traditions */}
      <GlassCard className="p-5 space-y-4">
        <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
          <Music className="w-4 h-4 text-amber-500" />
          <span>Indigenous Folk Flute & Drum Recordings</span>
        </h3>

        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-gray-100/60 dark:bg-gray-800/60 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-200">Sarhul Harvest Drum Symphony (Mandhar & Tamak)</p>
              <span className="text-[10px] text-gray-400">Recorded in Simdega, Jharkhand • 3:42</span>
            </div>
            <button className="px-3 py-1.5 rounded-full bg-amber-500 text-white font-bold text-xs">
              ▶ Play
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
