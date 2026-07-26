'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Film, Users, ShoppingBag, MessageSquare, Bot } from 'lucide-react';

export default function MobileDock() {
  const pathname = usePathname();

  const dockItems = [
    { label: 'Feed', href: '/', icon: Home },
    { label: 'Reels', href: '/reels', icon: Film },
    { label: 'Chat', href: '/messenger', icon: MessageSquare },
    { label: 'Tribes', href: '/communities', icon: Users },
    { label: 'Crafts', href: '/marketplace', icon: ShoppingBag },
    { label: 'AI Bot', href: '/ai-assistant', icon: Bot },
  ];

  return (
    <div className="lg:hidden fixed bottom-3 left-3 right-3 z-50">
      <nav className="liquid-glass rounded-full px-3 py-2 flex items-center justify-around shadow-2xl backdrop-blur-2xl border border-white/20 dark:border-gray-800">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center p-2 rounded-full transition-all ${
                isActive ? 'text-emerald-500 scale-110' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-bold mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
