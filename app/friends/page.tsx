'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import { VerifiedBadge, TribeBadge } from '@/components/ui/Badge';
import { Users, UserPlus, MapPin, Search, Compass, Check } from 'lucide-react';

const SUGGESTED_FRIENDS = [
  { id: 'f_1', name: 'Ramesh Gond', username: 'ramesh_gond', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', tribe: 'Gond', district: 'Bastar', mutual: 12 },
  { id: 'f_2', name: 'Lalitha Toda', username: 'nilgiri_toda', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', tribe: 'Toda', district: 'Nilgiris', mutual: 8 },
  { id: 'f_3', name: 'Devanand Munda', username: 'munda_dev', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', tribe: 'Munda', district: 'Khunti', mutual: 24 },
];

export default function FriendsPage() {
  const [requestedIds, setRequestedIds] = useState<Record<string, boolean>>({});

  const handleAddFriend = (id: string) => {
    setRequestedIds(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <Users className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Tribal Friends & Connections
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Connect with members from your village, district, or clan across India.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {SUGGESTED_FRIENDS.map((f) => (
          <GlassCard key={f.id} className="p-4 text-center space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <Avatar src={f.avatar} alt={f.name} size="lg" className="mx-auto" />
              <div>
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100">{f.name}</h3>
                <span className="text-xs text-emerald-600 dark:text-emerald-400">@{f.username}</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <TribeBadge name={f.tribe} />
              </div>
              <p className="text-[10px] text-gray-400 flex items-center justify-center">
                <MapPin className="w-3 h-3 mr-0.5 text-amber-500" /> {f.district} • {f.mutual} mutual connections
              </p>
            </div>

            <button
              onClick={() => handleAddFriend(f.id)}
              className={`w-full py-2 px-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1 ${
                requestedIds[f.id]
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {requestedIds[f.id] ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              <span>{requestedIds[f.id] ? 'Request Sent' : 'Add Friend'}</span>
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
