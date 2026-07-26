'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StoryTray from '@/components/feed/StoryTray';
import PostItem from '@/components/feed/PostItem';
import CreatePostModal from '@/components/feed/CreatePostModal';
import Avatar from '@/components/ui/Avatar';
import { useAuth } from '@/components/auth/AuthContext';
import { Sparkles, Image, BarChart2, MapPin, Compass, Flame, HeartHandshake } from 'lucide-react';

export default function HomeFeedPage() {
  const router = useRouter();
  const { currentUser, posts, isLoading, addPost } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'for_you' | 'following' | 'trending' | 'heritage'>('for_you');

  // Client-side authentication guard: wait for auth loading to finish before checking
  useEffect(() => {
    if (!isLoading && !currentUser) {
      router.push('/welcome');
    }
  }, [currentUser, isLoading, router]);

  const handlePostCreated = (newPostData: any) => {
    addPost(newPostData);
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xl animate-pulse">
          🏹
        </div>
        <p className="text-xs text-gray-400 font-semibold">Loading Adivasi Connect...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      {/* 24h Stories Bar */}
      <div className="liquid-glass rounded-3xl p-4 shadow-lg">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center space-x-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Community Stories</span>
        </h3>
        <StoryTray />
      </div>

      {/* Quick Create Post Bar */}
      <div className="liquid-glass rounded-3xl p-4 shadow-lg border border-emerald-500/20">
        <div className="flex items-center space-x-3">
          <Avatar src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} alt={currentUser?.name || 'User'} size="md" />
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 text-left px-4 py-3 rounded-full text-xs text-gray-500 dark:text-gray-400 bg-gray-100/60 dark:bg-gray-800/60 hover:bg-gray-200/60 dark:hover:bg-gray-700/60 transition-colors"
          >
            {currentUser ? `Johar ${currentUser.name.split(' ')[0]}! Share an update or post an image...` : 'Share an update or post an image...'}
          </button>
        </div>

        <div className="flex items-center justify-around pt-3 mt-3 border-t border-gray-200/20 text-xs">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 font-semibold hover:opacity-80"
          >
            <Image className="w-4 h-4" />
            <span>Photo / Video</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 text-amber-600 dark:text-amber-400 font-semibold hover:opacity-80"
          >
            <BarChart2 className="w-4 h-4" />
            <span>Tribal Poll</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 font-semibold hover:opacity-80"
          >
            <MapPin className="w-4 h-4" />
            <span>Location Tag</span>
          </button>
        </div>
      </div>

      {/* Feed Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
        {[
          { id: 'for_you', label: 'For You', icon: Sparkles },
          { id: 'trending', label: 'Trending', icon: Flame },
          { id: 'following', label: 'Following', icon: HeartHandshake },
          { id: 'heritage', label: 'Tribe Heritage', icon: Compass },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 scale-105'
                  : 'liquid-glass text-gray-700 dark:text-gray-300 hover:text-emerald-500'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>

      {/* Create Post Modal Overlay */}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handlePostCreated}
      />
    </div>
  );
}
