'use client';

import React from 'react';
import Link from 'next/link';
import GlassCard from '@/components/ui/GlassCard';
import { ArrowRight, UserPlus, LogIn, Sparkles, ShieldCheck, HeartHandshake, Compass, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WelcomePage() {
  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center max-w-4xl mx-auto p-4 space-y-8">
      {/* Brand Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3 max-w-xl"
      >
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-600 via-amber-500 to-emerald-400 flex items-center justify-center text-white font-bold text-3xl mx-auto shadow-xl ring-4 ring-emerald-500/30">
          🏹
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent tracking-tight">
          Adivasi Connect
        </h1>
        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          "Connecting Every Tribal Community"
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed max-w-md mx-auto">
          India's largest digital platform dedicated to preserving tribal culture, forest rights (FRA 2006), artisan crafts, and connecting 104+ million indigenous citizens.
        </p>
      </motion.div>

      {/* Primary Action Buttons (Instagram Style) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-sm space-y-3"
      >
        <Link
          href="/signup"
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 hover:from-emerald-500 hover:to-amber-400 text-white font-extrabold text-xs shadow-xl flex items-center justify-center space-x-2 transition-all hover:scale-105"
        >
          <UserPlus className="w-4 h-4" />
          <span>Create New Account</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/login"
          className="w-full py-3.5 px-6 rounded-2xl liquid-glass hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 font-bold text-xs flex items-center justify-center space-x-2 transition-all"
        >
          <LogIn className="w-4 h-4" />
          <span>Sign In to Existing Account</span>
        </Link>
      </motion.div>

      {/* Feature Highlights Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
      >
        {[
          { title: 'Tribal Feed & Reels', desc: 'Share photos, short video reels, and traditional stories.', icon: Sparkles, color: 'text-amber-500' },
          { title: 'Verified Clan Badges', desc: 'Official Santhal, Gond, Bhil, Munda tribal member verification.', icon: ShieldCheck, color: 'text-emerald-500' },
          { title: 'Artisan Marketplace', desc: 'Direct buy & sell of handmade tribal crafts & organic food.', icon: HeartHandshake, color: 'text-indigo-500' },
          { title: 'Forest Rights & Schemes', desc: 'Instant ST scholarship calculator & MSP Mandi prices.', icon: Compass, color: 'text-rose-500' },
        ].map((f, i) => {
          const Icon = f.icon;
          return (
            <GlassCard key={i} className="p-4 text-center space-y-2">
              <Icon className={`w-6 h-6 ${f.color} mx-auto`} />
              <h4 className="font-bold text-xs text-gray-800 dark:text-gray-100">{f.title}</h4>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-normal">{f.desc}</p>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Security Privacy Notice */}
      <div className="flex items-center space-x-1.5 text-[11px] text-gray-400">
        <Lock className="w-3.5 h-3.5 text-emerald-500" />
        <span>End-to-end encrypted & protected by OWASP Security Standards</span>
      </div>
    </div>
  );
}
