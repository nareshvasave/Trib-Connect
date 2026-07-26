'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import { VerifiedBadge, TribeBadge } from '@/components/ui/Badge';
import PostItem from '@/components/feed/PostItem';
import EditProfileModal from '@/components/profile/EditProfileModal';
import { useAuth } from '@/components/auth/AuthContext';
import { MapPin, Sparkles, Edit3, Camera } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, posts } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const profileUser = currentUser || {
    id: 'usr_default',
    username: 'adivasi_member',
    name: 'Adivasi Member',
    email: 'member@adivasiconnect.org',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    bio: 'Proud tribal citizen preserving indigenous heritage.',
    role: 'USER' as const,
    isVerified: true,
    tribe: 'Santhal',
    village: 'Dumka',
    district: 'Dumka',
    state: 'Jharkhand',
    languages: ['Santali', 'Hindi', 'English'],
    followersCount: 120,
    followingCount: 45,
  };

  // Filter posts authored by this user or default posts
  const userPosts = posts.filter(
    (p) => p.authorUsername === profileUser.username || p.authorId === profileUser.id
  );
  const displayedPosts = userPosts.length > 0 ? userPosts : posts;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Cover & Header */}
      <GlassCard className="p-0 overflow-hidden relative">
        <div className="h-48 sm:h-64 relative bg-gray-800">
          <img src={profileUser.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        <div className="p-6 relative pt-0">
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between -mt-16 sm:-mt-20 gap-4 mb-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-end space-y-3 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
              <Avatar src={profileUser.avatar} alt={profileUser.name} size="xl" className="ring-4 ring-emerald-500/50" />
              <div>
                <div className="flex items-center space-x-2 justify-center sm:justify-start">
                  <h1 className="text-xl font-extrabold text-gray-800 dark:text-gray-100">{profileUser.name}</h1>
                  {profileUser.isVerified && <VerifiedBadge className="w-5 h-5 text-emerald-500" />}
                </div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">@{profileUser.username}</p>
                <div className="flex items-center space-x-2 mt-1 justify-center sm:justify-start">
                  <TribeBadge name={profileUser.tribe} />
                  <span className="text-[11px] text-gray-400 flex items-center">
                    <MapPin className="w-3 h-3 mr-0.5 text-amber-500" /> {profileUser.village}, {profileUser.district}, {profileUser.state}
                  </span>
                </div>
              </div>
            </div>

            {/* Edit Profile Button */}
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile & DP</span>
            </button>
          </div>

          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl border-t border-gray-200/20 pt-3">
            {profileUser.bio}
          </p>

          {/* Stats Bar */}
          <div className="flex items-center space-x-6 text-xs pt-4">
            <div>
              <span className="font-extrabold text-sm text-gray-800 dark:text-gray-100 block">{profileUser.followersCount}</span>
              <span className="text-[10px] text-gray-400">Followers</span>
            </div>
            <div>
              <span className="font-extrabold text-sm text-gray-800 dark:text-gray-100 block">{profileUser.followingCount}</span>
              <span className="text-[10px] text-gray-400">Following</span>
            </div>
            <div>
              <span className="font-extrabold text-sm text-emerald-500 block">{profileUser.tribe} Heritage Clan</span>
              <span className="text-[10px] text-gray-400">Verified Indigenous Member</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Profile Posts Timeline */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span>Timeline Posts</span>
        </h3>
        {displayedPosts.map((p) => (
          <PostItem key={p.id} post={p} />
        ))}
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  );
}
