'use client';

import React from 'react';
import Link from 'next/link';
import { MOCK_MANDI_PRICES } from '@/lib/mock-data';
import { 
  CloudSun, 
  TrendingUp, 
  Calendar, 
  ShieldAlert, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function RightBar() {
  return (
    <aside className="hidden xl:block w-72 shrink-0 sticky top-24 h-[calc(100vh-7rem)] overflow-y-auto no-scrollbar pl-2 space-y-4">
      {/* Local Forest Weather & Mandi Alert Widget */}
      <div className="liquid-glass rounded-2xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CloudSun className="w-5 h-5 text-amber-500" />
            <h4 className="font-bold text-xs text-gray-800 dark:text-gray-100">Bastar Forest Weather</h4>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            28°C
          </span>
        </div>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
          Partly cloudy with pleasant forest breezes. Good weather for Mahua collection.
        </p>
      </div>

      {/* Live Mandi MSP Price Ticker Card */}
      <div className="liquid-glass rounded-2xl p-4 shadow-lg space-y-3 border border-emerald-500/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>Live MFP Mandi MSP</span>
          </div>
          <Link href="/agriculture" className="text-[10px] text-emerald-500 hover:underline flex items-center">
            View All <ChevronRight className="w-3 h-3 ml-0.5" />
          </Link>
        </div>

        <div className="space-y-2 text-xs">
          {MOCK_MANDI_PRICES.slice(0, 3).map((item) => (
            <div key={item.id} className="p-2 rounded-xl bg-gray-100/60 dark:bg-gray-800/60 flex justify-between items-center">
              <div>
                <p className="font-bold text-gray-800 dark:text-gray-200 text-[11px]">{item.cropName}</p>
                <p className="text-[10px] text-gray-400">{item.district}, {item.state}</p>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">
                  ₹{item.marketPrice}
                </span>
                <span className="text-[9px] text-gray-400 block">MSP: ₹{item.mspPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Tribal Cultural Festivals */}
      <div className="liquid-glass rounded-2xl p-4 shadow-lg space-y-3 border border-amber-500/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
            <Calendar className="w-4 h-4 text-amber-500" />
            <span>Upcoming Festivals</span>
          </div>
          <Link href="/culture" className="text-[10px] text-amber-500 hover:underline">
            Calendar
          </Link>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
            <div className="flex justify-between font-bold text-gray-800 dark:text-gray-100 text-[11px]">
              <span>Sarhul Festival</span>
              <span className="text-amber-500">12 Apr</span>
            </div>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">
              Worship of the Sal tree & nature awakening in Jharkhand.
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
            <div className="flex justify-between font-bold text-gray-800 dark:text-gray-100 text-[11px]">
              <span>Baha Parab</span>
              <span className="text-emerald-500">20 Apr</span>
            </div>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">
              Santhal flower festival celebrating forest blossoms.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Helpline Card */}
      <div className="liquid-glass rounded-2xl p-4 shadow-lg bg-gradient-to-br from-rose-500/10 to-amber-500/10 border border-rose-500/20 text-xs space-y-2">
        <div className="flex items-center space-x-2 text-rose-500 font-bold">
          <ShieldAlert className="w-4 h-4" />
          <span>Tribal Emergency SOS</span>
        </div>
        <p className="text-[10px] text-gray-500 dark:text-gray-400">
          Immediate assistance for medical emergencies or forest distress.
        </p>
        <Link
          href="/health"
          className="inline-block w-full text-center py-2 px-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-md text-xs transition-colors"
        >
          Activate SOS Alert
        </Link>
      </div>
    </aside>
  );
}
