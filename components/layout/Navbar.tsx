'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ThemeToggle from '../theme/ThemeToggle';
import Avatar from '../ui/Avatar';
import { useAuth } from '../auth/AuthContext';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Bot, 
  ShieldAlert, 
  User, 
  LogOut,
  UserPlus,
  LogIn
} from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 py-3 max-w-7xl mx-auto">
      <nav className="liquid-glass rounded-2xl px-4 py-2.5 flex items-center justify-between shadow-lg backdrop-blur-xl">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-300">
              🏹
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
                Adivasi Connect
              </span>
              <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 -mt-1 hidden sm:inline">
                Connecting Every Tribal Community
              </span>
            </div>
          </Link>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search posts, tribes, schemes, crafts, jobs..."
            className="w-full pl-10 pr-4 py-2 rounded-full text-sm bg-gray-100/60 dark:bg-gray-800/60 border border-transparent focus:border-emerald-500/50 focus:bg-white dark:focus:bg-gray-900 focus:outline-none transition-all duration-200 text-gray-800 dark:text-gray-100 placeholder-gray-400"
          />
        </div>

        {/* Action Buttons & Profile Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Emergency SOS Quick Button */}
          <Link
            href="/health"
            className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-xs font-semibold transition-all duration-200"
          >
            <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
            <span>Emergency SOS</span>
          </Link>

          {/* AI Assistant Quick Link */}
          <Link
            href="/ai-assistant"
            className="p-2 rounded-full liquid-glass liquid-glass-hover text-emerald-600 dark:text-emerald-400 relative"
            title="Adivasi AI Companion"
          >
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping" />
          </Link>

          {/* Realtime Messenger Link */}
          <Link
            href="/messenger"
            className="p-2 rounded-full liquid-glass liquid-glass-hover text-gray-700 dark:text-gray-200 relative"
            title="Messenger"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] font-bold bg-emerald-500 text-white rounded-full">
              2
            </span>
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full liquid-glass liquid-glass-hover text-gray-700 dark:text-gray-200 relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 liquid-glass rounded-2xl p-4 shadow-2xl z-50 border border-emerald-500/20">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-sm text-gray-800 dark:text-gray-100">Notifications</h4>
                  <span className="text-xs text-emerald-500 font-semibold cursor-pointer">Mark all as read</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <p className="font-medium text-gray-800 dark:text-gray-200">
                      Welcome to Adivasi Connect! Connect with tribal communities across India.
                    </p>
                    <span className="text-[10px] text-gray-400 mt-1 block">Just now</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Dark / Light Mode Switch */}
          <ThemeToggle />

          {/* User Profile Avatar Menu or Login/Signup Triggers */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 focus:outline-none"
              >
                <Avatar src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} alt={currentUser.name} size="sm" isOnline />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-56 liquid-glass rounded-2xl p-3 shadow-2xl z-50 space-y-1">
                  <div className="p-2 border-b border-gray-200/20">
                    <p className="font-bold text-sm text-gray-800 dark:text-gray-100">{currentUser.name}</p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">@{currentUser.username} • {currentUser.tribe} Tribe</p>
                  </div>
                  <Link
                    href={`/profile/${currentUser.username}`}
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-200 rounded-xl hover:bg-emerald-500/10 hover:text-emerald-600 transition-colors"
                  >
                    <User className="w-4 h-4 text-emerald-500" />
                    <span>My Profile</span>
                  </Link>
                  <div className="border-t border-gray-200/20 pt-1">
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-rose-500 rounded-xl hover:bg-rose-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all hover:bg-emerald-500 hover:text-white flex items-center space-x-1"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
              <Link
                href="/signup"
                className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center space-x-1 shadow-md"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
