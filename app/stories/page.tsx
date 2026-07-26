'use client';

import React from 'react';
import StoryTray from '@/components/feed/StoryTray';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_STORIES } from '@/lib/mock-data';
import { Sparkles, Plus, Eye, Heart, Camera } from 'lucide-react';

export default function StoriesPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          24h Tribal Stories & Moments
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Share short moments from village celebrations, forest walks, artisan creations, and daily tribal life.
        </p>
      </div>

      {/* Interactive Story Tray */}
      <GlassCard>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
          Active Stories
        </h3>
        <StoryTray />
      </GlassCard>

      {/* Story Highlights & Archives Grid */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3 flex items-center space-x-2">
          <Camera className="w-4 h-4 text-emerald-500" />
          <span>Cultural Story Archives</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MOCK_STORIES.map((story) => (
            <GlassCard key={story.id} className="p-2 space-y-2">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <img src={story.mediaUrl} alt={story.authorName} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
                  <span className="font-bold text-xs">{story.authorName}</span>
                  <span className="text-[10px] text-gray-300 flex items-center mt-0.5">
                    <Eye className="w-3 h-3 mr-1 text-emerald-400" /> 1.2k Views
                  </span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
