'use client';

import React, { useState } from 'react';
import Avatar from '@/components/ui/Avatar';
import { MOCK_REELS } from '@/lib/mock-data';
import { Heart, MessageCircle, Share2, Download, Music, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReelsPage() {
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const reel = MOCK_REELS[currentReelIndex];

  const toggleLike = (id: string) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-md mx-auto h-[calc(100vh-8rem)] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-black border border-white/20 flex flex-col justify-between"
      >
        {/* Top Header */}
        <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center text-white">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="font-extrabold text-sm tracking-wide">Tribal Reels</h2>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-md">
            {currentReelIndex + 1} / {MOCK_REELS.length}
          </span>
        </div>

        {/* Video Player */}
        <video
          src={reel.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Bottom Content & Creator Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20 text-white space-y-3">
          {/* Creator Profile */}
          <div className="flex items-center space-x-3">
            <Avatar src={reel.authorAvatar} alt={reel.authorName} size="md" />
            <div>
              <h4 className="font-bold text-sm">{reel.authorName}</h4>
              <span className="text-xs text-emerald-400 font-medium">@{reel.authorUsername} • {reel.authorTribe} Tribe</span>
            </div>
            <button className="ml-auto px-3 py-1 rounded-full bg-emerald-500 hover:bg-emerald-600 font-bold text-xs shadow-md">
              Follow
            </button>
          </div>

          {/* Caption */}
          <p className="text-xs text-gray-200 leading-relaxed font-medium">
            {reel.caption}
          </p>

          {/* Audio Title */}
          <div className="flex items-center space-x-2 text-[11px] text-amber-300 font-semibold">
            <Music className="w-3.5 h-3.5 animate-spin-slow" />
            <span>{reel.audioTitle}</span>
          </div>
        </div>

        {/* Floating Right Actions Dock */}
        <div className="absolute right-4 bottom-24 z-30 flex flex-col items-center space-y-5 text-white">
          {/* Like */}
          <button
            onClick={() => toggleLike(reel.id)}
            className="flex flex-col items-center group"
          >
            <div className={`p-3 rounded-full backdrop-blur-md transition-all ${
              liked[reel.id] ? 'bg-rose-500 text-white scale-110' : 'bg-black/50 text-white group-hover:bg-rose-500/50'
            }`}>
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <span className="text-[10px] font-bold mt-1">
              {reel.likesCount + (liked[reel.id] ? 1 : 0)}
            </span>
          </button>

          {/* Comment */}
          <button className="flex flex-col items-center group">
            <div className="p-3 rounded-full bg-black/50 backdrop-blur-md group-hover:bg-emerald-500/50 transition-colors">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold mt-1">{reel.commentsCount}</span>
          </button>

          {/* Share */}
          <button className="flex flex-col items-center group">
            <div className="p-3 rounded-full bg-black/50 backdrop-blur-md group-hover:bg-amber-500/50 transition-colors">
              <Share2 className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold mt-1">{reel.sharesCount}</span>
          </button>

          {/* Download */}
          <button className="flex flex-col items-center group">
            <div className="p-3 rounded-full bg-black/50 backdrop-blur-md group-hover:bg-indigo-500/50 transition-colors">
              <Download className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold mt-1">Save</span>
          </button>
        </div>

        {/* Reel Slider Navigation Arrows */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex flex-col space-y-2">
          {currentReelIndex > 0 && (
            <button
              onClick={() => setCurrentReelIndex(currentReelIndex - 1)}
              className="px-2 py-1 rounded-full bg-black/60 text-white text-xs font-bold"
            >
              ▲ Prev
            </button>
          )}
          {currentReelIndex < MOCK_REELS.length - 1 && (
            <button
              onClick={() => setCurrentReelIndex(currentReelIndex + 1)}
              className="px-2 py-1 rounded-full bg-black/60 text-white text-xs font-bold"
            >
              ▼ Next
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
