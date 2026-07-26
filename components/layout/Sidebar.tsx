'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Film, 
  Sparkles, 
  MessageSquare, 
  Users, 
  ShoppingBag, 
  Briefcase, 
  Landmark, 
  Sprout, 
  HeartPulse, 
  BookOpen, 
  Bot, 
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home Feed', href: '/', icon: Home },
    { label: 'Reels Hub', href: '/reels', icon: Film },
    { label: '24h Stories', href: '/stories', icon: Sparkles },
    { label: 'Messenger', href: '/messenger', icon: MessageSquare },
    { label: 'Tribe Communities', href: '/communities', icon: Users },
    { label: 'Artisan Marketplace', href: '/marketplace', icon: ShoppingBag },
    { label: 'ST Jobs & Careers', href: '/jobs', icon: Briefcase },
    { label: 'Government Schemes', href: '/schemes', icon: Landmark },
    { label: 'Agriculture & MFP Mandi', href: '/agriculture', icon: Sprout },
    { label: 'Health & Emergency SOS', href: '/health', icon: HeartPulse },
    { label: 'Culture & Language Arcade', href: '/culture', icon: BookOpen },
    { label: 'Adivasi AI Companion', href: '/ai-assistant', icon: Bot },
  ];

  return (
    <aside className="hidden lg:block w-64 shrink-0 sticky top-24 h-[calc(100vh-7rem)] overflow-y-auto no-scrollbar pr-2">
      <div className="liquid-glass rounded-2xl p-3 shadow-lg space-y-1">
        <div className="px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md shadow-emerald-500/20'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Tribal Youth Empowerment Card */}
      <div className="mt-4 liquid-glass rounded-2xl p-4 border border-amber-500/30 text-xs text-center space-y-2">
        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 mx-auto font-bold">
          🌾
        </div>
        <h5 className="font-bold text-gray-800 dark:text-gray-100">Tribal Youth Skill Hub</h5>
        <p className="text-[11px] text-gray-500 dark:text-gray-400">
          Access free digital training & Van Dhan enterprise support.
        </p>
        <Link
          href="/jobs"
          className="inline-block w-full py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition-colors text-[11px]"
        >
          Explore Opportunities
        </Link>
      </div>
    </aside>
  );
}
