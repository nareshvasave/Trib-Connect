'use client';

import React from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_MANDI_PRICES } from '@/lib/mock-data';
import { Sprout, TrendingUp, CloudSun, ShieldAlert, Sparkles } from 'lucide-react';

export default function AgriculturePage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <Sprout className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Minor Forest Produce (MFP) & Mandi Portal
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Live Minimum Support Prices (MSP) set by Govt of India, district mandi rates, and organic farming advice.
        </p>
      </div>

      {/* Forest Weather & Mandi Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <GlassCard className="p-5 space-y-3">
          <div className="flex items-center space-x-2 text-amber-500 font-bold text-xs">
            <CloudSun className="w-5 h-5" />
            <span>Bastar & Chota Nagpur Forest Weather</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300">
            Optimal temperature for Mahua drying. Humidity 45%, Wind 12 km/h.
          </p>
        </GlassCard>

        <GlassCard className="p-5 space-y-3 border border-amber-500/30">
          <div className="flex items-center space-x-2 text-rose-500 font-bold text-xs">
            <ShieldAlert className="w-5 h-5" />
            <span>Forest Fire Advisory System</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300">
            Zero active fire hotspots reported in Khunti & Mayurbhanj forest divisions today.
          </p>
        </GlassCard>
      </div>

      {/* Mandi MSP Prices Table */}
      <GlassCard className="p-5 space-y-4">
        <div className="flex justify-between items-center border-b border-gray-200/20 pb-3">
          <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>Live Govt MSP vs District Mandi Rates</span>
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
            Updated Today
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200/20 text-gray-400 font-semibold uppercase text-[10px]">
                <th className="py-2">Produce Item</th>
                <th className="py-2">District Mandi</th>
                <th className="py-2">Govt MSP Rate</th>
                <th className="py-2">Market Mandi Price</th>
                <th className="py-2">Price Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/10">
              {MOCK_MANDI_PRICES.map((item) => (
                <tr key={item.id} className="hover:bg-emerald-500/5 transition-colors">
                  <td className="py-3 font-bold text-gray-800 dark:text-gray-100">{item.cropName}</td>
                  <td className="py-3 text-gray-500 dark:text-gray-400">{item.district}, {item.state}</td>
                  <td className="py-3 font-semibold text-gray-700 dark:text-gray-300">₹{item.mspPrice} {item.unit}</td>
                  <td className="py-3 font-extrabold text-emerald-600 dark:text-emerald-400">₹{item.marketPrice} {item.unit}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-500">
                      {item.trend} ▲
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
