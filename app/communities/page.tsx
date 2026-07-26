'use client';

import React from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Users, Shield, MapPin, MessageSquare, Sparkles, ChevronRight } from 'lucide-react';

const TRIBAL_COMMUNITIES = [
  {
    id: 'trb_gond',
    name: 'Gond Tribe Community',
    state: 'Madhya Pradesh, Chhattisgarh, Odisha',
    language: 'Gondi',
    members: '1.2M Members',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80',
    description: 'Home of traditional Gond art, Pardhan bards, and rich oral mythologies of Central India.',
  },
  {
    id: 'trb_santhal',
    name: 'Santhal Heritage Community',
    state: 'Jharkhand, West Bengal, Odisha',
    language: 'Santali (Ol Chiki)',
    members: '1.8M Members',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80',
    description: 'Dedicated to preserving Ol Chiki script, Baha & Sohrai festivals, and Santhal traditional dances.',
  },
  {
    id: 'trb_bhil',
    name: 'Bhil Warriors & Artisans',
    state: 'Rajasthan, Gujarat, MP, Maharashtra',
    language: 'Bhili',
    members: '2.1M Members',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&auto=format&fit=crop&q=80',
    description: 'Famous for Pithora sacred ritual paintings, archers history, and Bhagoriya festival gatherings.',
  },
  {
    id: 'trb_munda',
    name: 'Munda Culture & Jal Jangal Zameen',
    state: 'Jharkhand, Odisha',
    language: 'Mundari',
    members: '890k Members',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80',
    description: 'Legacy of Ulgulan leader Birsa Munda, forest rights stewardship, and Sasandiri stone megaliths.',
  },
  {
    id: 'trb_khasi',
    name: 'Khasi Living Root Builders',
    state: 'Meghalaya',
    language: 'Khasi',
    members: '540k Members',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80',
    description: 'Matrilineal society celebrated for bio-engineering living root bridges and sacred groves preservation.',
  },
  {
    id: 'trb_toda',
    name: 'Nilgiri Toda Heritage',
    state: 'Tamil Nadu',
    language: 'Toda',
    members: '45k Members',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
    description: 'Pastoral tribe in the Nilgiri Biosphere known for barrel-vaulted huts & unique Pukhoor embroidery.',
  },
];

export default function CommunitiesPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500 mx-auto">
          <Users className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Tribal Communities & Clans
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Join your indigenous tribe hub, connect with elders, discuss clan lineage, and celebrate heritage.
        </p>
      </div>

      {/* Grid of Communities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TRIBAL_COMMUNITIES.map((tribe) => (
          <GlassCard key={tribe.id} className="p-0 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-36">
                <img src={tribe.image} alt={tribe.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                    {tribe.members}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100">{tribe.name}</h3>
                <div className="flex items-center space-x-1 text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                  <MapPin className="w-3 h-3" />
                  <span>{tribe.state}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                  {tribe.description}
                </p>
              </div>
            </div>

            <div className="p-4 pt-0">
              <button className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center space-x-1">
                <span>Join Community</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
