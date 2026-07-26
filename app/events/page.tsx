'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Calendar, MapPin, Ticket, Sparkles, Check } from 'lucide-react';

const EVENTS = [
  {
    id: 'evt_1',
    title: 'Sarhul Grand Spring Harvest Festival 2026',
    location: 'Morabadi Ground, Ranchi, Jharkhand',
    date: '12 April 2026',
    time: '10:00 AM onwards',
    organizer: 'All India Tribal Cultural Board',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    description: 'Annual gathering celebrating Sarhul tree worship, Mandhar drum performance, and traditional dance.',
  },
  {
    id: 'evt_2',
    title: 'Bhagoriya Haat Festival & Crafts Fair',
    location: 'Jhabua, Madhya Pradesh',
    date: '18 March 2026',
    time: '09:00 AM onwards',
    organizer: 'Bhil Art Cooperative',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&auto=format&fit=crop&q=80',
    description: 'Famous weekly haat fair featuring traditional matchmaking rituals, flute performances, and Pithora art.',
  },
];

export default function EventsPage() {
  const [rsvpState, setRsvpState] = useState<Record<string, boolean>>({});

  const handleRSVP = (id: string) => {
    setRsvpState(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-amber-500/20">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500 mx-auto">
          <Calendar className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-500 bg-clip-text text-transparent">
          Tribal Cultural Festivals & Event Booking
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          RSVP for village celebrations, music gatherings, and craft melas.
        </p>
      </div>

      <div className="space-y-4">
        {EVENTS.map((evt) => (
          <GlassCard key={evt.id} className="p-0 overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-64 h-48 md:h-auto relative shrink-0">
              <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-amber-300 backdrop-blur-md">
                {evt.date}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="font-bold text-base text-gray-800 dark:text-gray-100">{evt.title}</h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{evt.organizer}</p>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">{evt.description}</p>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-2 border-t border-gray-200/20">
                <span className="text-[11px] text-gray-400 flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-amber-500" /> {evt.location}
                </span>

                <button
                  onClick={() => handleRSVP(evt.id)}
                  className={`px-4 py-2 rounded-xl text-white font-bold text-xs shadow-md transition-all flex items-center space-x-1 ${
                    rsvpState[evt.id] ? 'bg-emerald-500' : 'bg-amber-500 hover:bg-amber-600'
                  }`}
                >
                  {rsvpState[evt.id] ? <Check className="w-4 h-4" /> : <Ticket className="w-4 h-4" />}
                  <span>{rsvpState[evt.id] ? 'Attending ✓' : 'Free RSVP Entry'}</span>
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
