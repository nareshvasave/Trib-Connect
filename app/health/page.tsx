'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_HEALTH_CENTERS } from '@/lib/mock-data';
import { HeartPulse, ShieldAlert, PhoneCall, MapPin, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function HealthPage() {
  const [sosActivated, setSosActivated] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Emergency SOS Banner */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-4 border border-rose-500/40 bg-gradient-to-br from-rose-500/10 via-transparent to-amber-500/10">
        <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 mx-auto animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-xl font-extrabold text-rose-600 dark:text-rose-400">
          Tribal Emergency SOS & Health Network
        </h1>
        <p className="text-xs text-gray-600 dark:text-gray-300 max-w-md mx-auto">
          In case of medical emergencies, snakebite, forest distress, or maternal emergencies, activate immediate GPS dispatch to nearest Tribal Health Center & Forest Guard.
        </p>

        {!sosActivated ? (
          <button
            onClick={() => setSosActivated(true)}
            className="py-3 px-8 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm shadow-xl shadow-rose-500/30 transition-all transform hover:scale-105"
          >
            🚨 ACTIVATE SOS EMERGENCY DISPATCH
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-rose-500/20 border border-rose-500 text-rose-500 font-bold text-xs space-y-2 max-w-md mx-auto">
            <div className="flex items-center justify-center space-x-2">
              <AlertTriangle className="w-5 h-5 animate-bounce" />
              <span>SOS ALERT SENT TO KHUNTI DISTRICT PHC & MOBILE UNIT!</span>
            </div>
            <p className="text-[11px] text-gray-200">
              Live GPS Location Shared: <strong>23.0711° N, 85.2786° E (Khunti, Jharkhand)</strong>. An ambulance has been dispatched.
            </p>
            <button
              onClick={() => setSosActivated(false)}
              className="py-1 px-3 bg-white text-rose-600 font-bold rounded-lg text-[10px]"
            >
              Cancel Alert
            </button>
          </div>
        )}
      </div>

      {/* Health Center Directory */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 flex items-center space-x-2">
          <HeartPulse className="w-4 h-4 text-emerald-500" />
          <span>Nearby Tribal Primary Health Centers (PHCs)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_HEALTH_CENTERS.map((hc) => (
            <GlassCard key={hc.id} className="p-4 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    {hc.type}
                  </span>
                  <h4 className="font-bold text-xs text-gray-800 dark:text-gray-100 mt-1">{hc.name}</h4>
                  <span className="text-[10px] text-gray-400 flex items-center mt-0.5">
                    <MapPin className="w-3 h-3 mr-1 text-amber-500" /> {hc.district}, {hc.state}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200/20 flex justify-between items-center text-xs">
                <a
                  href={`tel:${hc.contact}`}
                  className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1 hover:underline"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{hc.contact}</span>
                </a>
                <span className="text-[10px] font-semibold text-emerald-500">24x7 Ready</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
