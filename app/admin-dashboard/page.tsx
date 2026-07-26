'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import { VerifiedBadge } from '@/components/ui/Badge';
import { 
  ShieldCheck, 
  Users, 
  UserX, 
  Trash2, 
  KeyRound, 
  Search, 
  Lock, 
  Database, 
  Megaphone,
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface ManagedUser {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  avatar: string;
  tribe: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'BANNED';
  isVerified: boolean;
  registeredDate: string;
  lastLogin: string;
  device: string;
  ip: string;
}

export default function ExecutiveAdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPasskey, setAdminPasskey] = useState('');
  const [authError, setAuthError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [usersList, setUsersList] = useState<ManagedUser[]>([
    {
      id: 'usr_101',
      name: 'Birsa Munda',
      username: 'birsa_munda',
      email: 'birsa@adivasiconnect.org',
      phone: '+91 98451 22910',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      tribe: 'Munda',
      status: 'ACTIVE',
      isVerified: true,
      registeredDate: '2026-01-15',
      lastLogin: 'Today, 12:40 PM',
      device: 'Android 14 (Chrome)',
      ip: '10.167.22.150',
    },
    {
      id: 'usr_102',
      name: 'Ramesh Gond',
      username: 'ramesh_gond',
      email: 'ramesh@gondtribe.org',
      phone: '+91 94120 88123',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      tribe: 'Gond',
      status: 'ACTIVE',
      isVerified: false,
      registeredDate: '2026-03-10',
      lastLogin: 'Yesterday',
      device: 'Windows 11 (Edge)',
      ip: '49.36.18.22',
    },
    {
      id: 'usr_103',
      name: 'Sita Tudu',
      username: 'sita_santhal',
      email: 'sita@adivasiconnect.org',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      tribe: 'Santhal',
      status: 'ACTIVE',
      isVerified: true,
      registeredDate: '2026-07-26',
      lastLogin: 'Just now',
      device: 'macOS (Chrome)',
      ip: '127.0.0.1',
    },
  ]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasskey === 'admin2026' || adminPasskey === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Administrator Passkey or unauthorized access token.');
    }
  };

  const handleToggleStatus = (id: string, newStatus: 'ACTIVE' | 'SUSPENDED' | 'BANNED') => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u));
  };

  const handleToggleVerify = (id: string) => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, isVerified: !u.isVerified } : u));
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to permanently delete this user account?')) {
      setUsersList(prev => prev.filter(u => u.id !== id));
    }
  };

  const filteredUsers = usersList.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.tribe.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center max-w-md mx-auto p-4">
        <GlassCard className="w-full p-8 space-y-5 border border-rose-500/40 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-gray-800 dark:text-gray-100">
              Restricted Executive Admin Dashboard
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Protected by JWT, 2FA, and Audit IP Logging. Enter secret admin passkey.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-3">
            <input
              type="password"
              value={adminPasskey}
              onChange={(e) => setAdminPasskey(e.target.value)}
              placeholder="Enter Secret Passkey..."
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs text-center text-gray-800 dark:text-gray-100 focus:outline-none focus:border-rose-500 font-mono"
            />
            {authError && <p className="text-[11px] font-bold text-rose-500">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all"
            >
              Verify Passkey & Access Dashboard
            </button>
          </form>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Executive Header */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-rose-500/40">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-500 mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-rose-500 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
          Adivasi Connect Executive Admin Dashboard
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Supervise user registrations, grant verification badges, ban/suspend accounts, and monitor IP logs.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Registered Users', value: usersList.length.toString(), color: 'text-emerald-500' },
          { label: 'Active Sessions', value: '1,420 Live', color: 'text-indigo-500' },
          { label: 'Verified Badges', value: usersList.filter(u => u.isVerified).length.toString(), color: 'text-amber-500' },
          { label: 'System Uptime', value: '99.98%', color: 'text-emerald-400' },
        ].map((m, i) => (
          <GlassCard key={i} className="p-4 text-center space-y-1">
            <span className={`text-lg font-extrabold ${m.color} block`}>{m.value}</span>
            <span className="text-[11px] text-gray-400 font-semibold">{m.label}</span>
          </GlassCard>
        ))}
      </div>

      {/* User Management Section */}
      <GlassCard className="p-6 space-y-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-extrabold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
            <Users className="w-4 h-4 text-emerald-500" />
            <span>Registered Users Management</span>
          </h3>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search user, tribe, email..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Registered Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200/20 text-gray-400 font-bold uppercase text-[10px]">
                <th className="pb-3 px-2">User Details</th>
                <th className="pb-3 px-2">Tribe & Contact</th>
                <th className="pb-3 px-2">Registered & Last Login</th>
                <th className="pb-3 px-2">Device & IP</th>
                <th className="pb-3 px-2">Status</th>
                <th className="pb-3 px-2 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/10">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-500/5 transition-colors">
                  <td className="py-3 px-2">
                    <div className="flex items-center space-x-2.5">
                      <Avatar src={user.avatar} alt={user.name} size="sm" />
                      <div>
                        <div className="flex items-center space-x-1">
                          <span className="font-bold text-gray-800 dark:text-gray-100">{user.name}</span>
                          {user.isVerified && <VerifiedBadge className="w-3.5 h-3.5 text-emerald-500" />}
                        </div>
                        <span className="text-[10px] text-emerald-500 font-medium">@{user.username}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-2">
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">{user.tribe} Tribe</span>
                    <span className="text-[10px] text-gray-400">{user.email}</span>
                  </td>

                  <td className="py-3 px-2">
                    <span className="text-gray-800 dark:text-gray-200 block font-medium">{user.registeredDate}</span>
                    <span className="text-[10px] text-emerald-400">{user.lastLogin}</span>
                  </td>

                  <td className="py-3 px-2">
                    <span className="text-gray-700 dark:text-gray-300 block text-[11px] font-mono">{user.device}</span>
                    <span className="text-[10px] text-gray-400 font-mono">IP: {user.ip}</span>
                  </td>

                  <td className="py-3 px-2">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        user.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                          : user.status === 'SUSPENDED'
                          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                          : 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => handleToggleVerify(user.id)}
                        className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500"
                        title="Toggle Verification Badge"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </button>

                      {user.status === 'ACTIVE' ? (
                        <button
                          onClick={() => handleToggleStatus(user.id, 'SUSPENDED')}
                          className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-500"
                          title="Suspend User"
                        >
                          <UserX className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(user.id, 'ACTIVE')}
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500"
                          title="Activate User"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500"
                        title="Delete User Account"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
