'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Compass, MapPin, Star, Calendar, Check } from 'lucide-react';

const ECO_DESTINATIONS = [
  {
    id: 'tr_1',
    name: 'Nongriat Living Root Eco-Homestay',
    location: 'Cherrapunji, Meghalaya (Khasi Hills)',
    price: '₹1,500 / night',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80',
    description: 'Experience authentic Khasi hospitality nestled near double-decker living root bridges and waterfalls.',
  },
  {
    id: 'tr_2',
    name: 'Bastar Tribal Village & Craft Retreat',
    location: 'Kondagaon, Chhattisgarh (Gond Country)',
    price: '₹1,800 / night',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80',
    description: 'Stay with traditional Dokra metal artisans and enjoy organic forest meals and Pardhan folk songs.',
  },
];

export default function TourismPage() {
  const [bookedIds, setBookedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <Compass className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Tribal Eco-Tourism & Village Homestays
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Support community-managed eco-tourism directly owned by indigenous tribal families.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ECO_DESTINATIONS.map((dest) => (
          <GlassCard key={dest.id} className="p-0 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-44">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-amber-300 backdrop-blur-md flex items-center">
                  <Star className="w-3 h-3 fill-current mr-1 text-amber-400" /> {dest.rating}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100">{dest.name}</h3>
                <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center">
                  <MapPin className="w-3 h-3 mr-1" /> {dest.location}
                </span>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  {dest.description}
                </p>
              </div>
            </div>

            <div className="p-4 pt-0 flex justify-between items-center">
              <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400">{dest.price}</span>
              <button
                onClick={() => setBookedIds(prev => ({ ...prev, [dest.id]: true }))}
                className={`py-2 px-4 rounded-xl text-white font-bold text-xs shadow-md transition-all ${
                  bookedIds[dest.id] ? 'bg-emerald-500' : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {bookedIds[dest.id] ? 'Booking Requested ✓' : 'Book Homestay'}
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
