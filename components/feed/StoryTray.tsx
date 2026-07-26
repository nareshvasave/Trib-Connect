'use client';

import React, { useState } from 'react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../auth/AuthContext';
import { MOCK_STORIES } from '@/lib/mock-data';
import { Story } from '@/lib/types';
import { Plus, X, Heart, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StoryTray() {
  const { currentUser } = useAuth();
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [storyIndex, setStoryIndex] = useState<number>(0);

  const handleOpenStory = (story: Story, index: number) => {
    setActiveStory(story);
    setStoryIndex(index);
  };

  const handleNextStory = () => {
    if (storyIndex < MOCK_STORIES.length - 1) {
      const nextIdx = storyIndex + 1;
      setStoryIndex(nextIdx);
      setActiveStory(MOCK_STORIES[nextIdx]);
    } else {
      setActiveStory(null);
    }
  };

  const handlePrevStory = () => {
    if (storyIndex > 0) {
      const prevIdx = storyIndex - 1;
      setStoryIndex(prevIdx);
      setActiveStory(MOCK_STORIES[prevIdx]);
    }
  };

  return (
    <>
      {/* Horizontal Story Tray */}
      <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-2">
        {/* Create Story Button */}
        <div className="flex flex-col items-center shrink-0 cursor-pointer group">
          <div className="relative w-16 h-16 rounded-2xl liquid-glass flex items-center justify-center p-1 group-hover:scale-105 transition-transform border border-emerald-500/30">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt="My Story"
              className="w-full h-full rounded-xl object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                <Plus className="w-4 h-4 font-bold" />
              </div>
            </div>
          </div>
          <span className="text-[11px] font-semibold mt-1.5 text-gray-700 dark:text-gray-300">Add Story</span>
        </div>

        {/* Story List */}
        {MOCK_STORIES.map((story, idx) => (
          <div
            key={story.id}
            onClick={() => handleOpenStory(story, idx)}
            className="flex flex-col items-center shrink-0 cursor-pointer group"
          >
            <div className={`p-0.5 rounded-2xl bg-gradient-to-tr ${
              story.isUnread ? 'from-emerald-500 via-amber-500 to-indigo-500' : 'from-gray-400 to-gray-600'
            } group-hover:scale-105 transition-transform`}>
              <div className="w-15 h-15 rounded-xl overflow-hidden relative">
                <img
                  src={story.mediaUrl}
                  alt={story.authorName}
                  className="w-16 h-16 object-cover"
                />
              </div>
            </div>
            <span className="text-[11px] font-semibold mt-1.5 text-gray-700 dark:text-gray-300 max-w-[64px] truncate">
              {story.authorName.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Story Full Screen Overlay Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-hidden"
          >
            {/* Previous Story Arrow */}
            {storyIndex > 0 && (
              <button
                onClick={handlePrevStory}
                className="absolute left-4 z-30 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hidden sm:flex"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Story Arrow */}
            {storyIndex < MOCK_STORIES.length - 1 && (
              <button
                onClick={handleNextStory}
                className="absolute right-4 z-30 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hidden sm:flex"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full max-w-sm h-[85vh] rounded-3xl overflow-hidden bg-gray-950 flex flex-col shadow-2xl border border-white/10">
              {/* Progress Bar Header */}
              <div className="absolute top-2 left-2 right-2 z-30 flex gap-1">
                {MOCK_STORIES.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      i <= storyIndex ? 'bg-emerald-500' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>

              {/* Story Author Header */}
              <div className="absolute top-4 left-0 right-0 p-4 z-30 bg-gradient-to-b from-black/90 via-black/40 to-transparent flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Avatar src={activeStory.authorAvatar} alt={activeStory.authorName} size="sm" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{activeStory.authorName}</h4>
                    <span className="text-[10px] text-gray-300">{activeStory.expiresAt}</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveStory(null)}
                  className="p-1.5 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Story Image / Content */}
              <div className="flex-1 w-full h-full relative flex items-center justify-center bg-black">
                <img
                  src={activeStory.mediaUrl}
                  alt="Story content"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Caption Overlay */}
              {activeStory.caption && (
                <div className="absolute bottom-16 left-4 right-4 z-30 p-3 rounded-2xl bg-black/70 backdrop-blur-md text-white text-xs font-medium text-center border border-white/10">
                  {activeStory.caption}
                </div>
              )}

              {/* Story Reply Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-3 z-30 bg-gradient-to-t from-black/95 to-transparent flex items-center space-x-2">
                <input
                  type="text"
                  placeholder={`Reply to ${activeStory.authorName}...`}
                  className="flex-1 px-4 py-2 rounded-full text-xs bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:bg-white/30"
                />
                <button className="p-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-md">
                  <Send className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-rose-500/80 text-white hover:bg-rose-500 shadow-md">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
